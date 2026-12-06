// components/navigation/Navbar.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, CALENDAR_URL, CTA_LABEL } from "@/lib/constants";

const EASE = [0.16, 1, 0.3, 1] as const;

// Below this width the hamburger menu is used. 1024px (not 768px) because the
// centred desktop links and the long CTA button collide on tablets.
const DESKTOP_QUERY = "(min-width: 1024px)";

// Home-page sections the navbar tracks for its active state.
const SECTION_IDS = ["products", "industries"] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const pathname = usePathname();

  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const ticking = useRef(false);

  // Single rAF-throttled scroll handler drives both the scrolled state
  // and the progress bar — avoids two listeners doing redundant work.
  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(scrollTop > 24);
        setProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
        ticking.current = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight Products / Industries while that section is in view
  // on the home page (those two nav items are anchors, not separate routes).
  useEffect(() => {
    setActiveSection(null);
    if (pathname !== "/") return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) setActiveSection(id);
          else setActiveSection((cur) => (cur === id ? null : cur));
        });
      },
      // a thin band across the middle of the viewport
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Close the mobile menu on route change and when the viewport becomes desktop.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    // lets the floating chat bubble / sticky CTA step aside (see .menu-hide in globals.css)
    if (menuOpen) document.body.setAttribute("data-menu-open", "true");
    else document.body.removeAttribute("data-menu-open");
    if (menuOpen) firstLinkRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      document.body.removeAttribute("data-menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && menuRef.current) {
        // Trap focus between the toggle button and the menu contents.
        const inMenu = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>(
            'a, button, [tabindex]:not([tabindex="-1"])'
          )
        );
        const focusable = [menuButtonRef.current, ...inMenu].filter(
          (el): el is HTMLElement => el !== null
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && activeSection === null;
    if (href.startsWith("/#")) return pathname === "/" && activeSection === href.slice(2);
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Same-page links (Home / #products / #industries while already on "/")
  // are scrolled to explicitly so they work identically on every browser;
  // links from other pages use normal Next.js navigation.
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    if (pathname !== "/") return;
    if (href === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", "/");
    } else if (href.startsWith("/#")) {
      const el = document.getElementById(href.slice(2));
      if (!el) return;
      e.preventDefault();
      // let the menu's scroll lock release before scrolling
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      window.history.pushState(null, "", href);
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <motion.nav
        aria-label="Primary"
        initial={false}
        animate={{
          backgroundColor:
            scrolled || menuOpen ? "rgba(250,246,238,0.92)" : "rgba(250,246,238,0)",
          borderBottomColor:
            scrolled || menuOpen ? "rgba(21,20,18,0.10)" : "rgba(21,20,18,0)",
        }}
        transition={{ duration: 0.3, ease: EASE }}
        // z-[70] keeps the bar (and its toggle button) above the z-[60] mobile menu
        className="fixed top-0 left-0 right-0 z-[70] border-b backdrop-blur-md"
      >
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-accent"
          style={{ width: `${progress * 100}%`, transition: "width 0.1s linear" }}
        />
        <div
          className={`relative max-w-[1280px] mx-auto flex items-center justify-between px-5 sm:px-6 transition-[padding] duration-300 ${
            scrolled ? "py-2 lg:py-[14px]" : "py-3 lg:py-6"
          }`}
        >
          {/* Logo — fixed left anchor of the header row.
              Desktop (lg+): 112px, exactly as before.
              Mobile / tablet: 64px. The PNG has transparent padding around the
              mark, so negative vertical margins stop that padding from
              inflating the bar height. */}
          <Link
            href="/"
            aria-label="Syvorix home"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center shrink-0 -my-2 lg:my-0 focus-visible-ring"
          >
            <Image
              src="/logo/syvorix-mark.png"
              alt="Syvorix"
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 112px, 64px"
              className="h-16 w-16 lg:h-28 lg:w-28"
              priority
            />
          </Link>

          {/* Absolutely centered so the links sit in the true middle of the
              header regardless of logo/button width on either side. */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link text-sm relative py-1 transition-colors focus-visible-ring ${
                    active ? "text-text-primary" : "text-muted hover:text-text-primary"
                  }`}
                >
                  {link.label}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-[1.5px] bg-accent"
                    initial={false}
                    animate={{ width: active ? "100%" : "0%" }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary focus-visible-ring"
            >
              {CTA_LABEL}
            </a>
          </div>

          {/* Mobile / tablet menu toggle — lives in the bar itself, so it is
              always vertically centred with the logo and moves with the bar
              when it shrinks on scroll. */}
          <button
            ref={menuButtonRef}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden relative w-11 h-11 shrink-0 rounded-full flex items-center justify-center
                       bg-bg-secondary text-text-primary border border-border shadow-sm
                       transition-colors hover:border-accent focus-visible-ring"
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="close-icon"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <X size={20} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu-icon"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Menu size={20} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile / tablet menu: sits below the bar (z-[60] < nav z-[70]) so the
          logo and toggle stay visible and tappable while it is open. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="lg:hidden fixed inset-0 z-[60] flex flex-col px-5 sm:px-6 pt-24 pb-8 bg-page overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <div className="flex flex-col border-t border-border">
              {NAV_LINKS.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    className="border-b border-border"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 + i * 0.05, ease: EASE }}
                  >
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-4 text-xl font-medium focus-visible-ring ${
                        active ? "text-text-primary" : "text-muted"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full bg-accent transition-opacity ${
                          active ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.a
              href={CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-primary mt-auto w-full py-4 text-center focus-visible-ring"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 + NAV_LINKS.length * 0.05, ease: EASE }}
            >
              {CTA_LABEL}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
