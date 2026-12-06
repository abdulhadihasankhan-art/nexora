// components/sections/ProductsShowcase.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, type Product } from "@/lib/constants";

// A product card opens its store/product page when `href` is set in
// lib/constants.ts; otherwise it opens the Syvorix AI assistant with a
// question about that product (same event the hero chat card uses).
function askAboutProduct(p: Product) {
  window.dispatchEvent(
    new CustomEvent("open-nexora-ai", { detail: { message: `Tell me about ${p.name}` } })
  );
}

export function ProductsShowcase() {
  return (
    <section id="products" data-surface="dark" className="py-24 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-xl mb-16">
          <div className="inline-block text-xs font-medium tracking-widest uppercase mb-4 px-3 py-1 rounded-pill border border-border text-muted">
            Products
          </div>
          <h2 className="text-[26px] md:text-2xl font-display font-semibold uppercase tracking-tight mb-4">
            Real AI products we&apos;ve shipped.
          </h2>
          <p className="text-muted text-lg">
            Live software serving real users — proof we build AI that works, not demos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCTS.map((p, i) => {
            const cardClass =
              "group relative block rounded-lg border border-border bg-bg-secondary p-6 cursor-pointer transition-colors duration-300 hover:border-accent focus-visible-ring";
            const motionProps = {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-80px" },
              transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] as const },
              whileHover: { y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.45)" },
            };
            const body = (
              <>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-accent text-ink font-semibold shrink-0">
                      {p.initial}
                    </div>
                    <div>
                      <h3 className="font-medium text-lg leading-tight">{p.name}</h3>
                      <span className={`text-xs ${p.inDevelopment ? "text-muted" : "text-accent-ink"}`}>
                        {p.tag}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-muted transition duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-muted text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="text-xs border-t border-border pt-3 text-muted">{p.stat}</div>
              </>
            );

            return p.href ? (
              <motion.a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} — ${p.desc}`}
                className={cardClass}
                {...motionProps}
              >
                {body}
              </motion.a>
            ) : (
              <motion.div
                key={p.name}
                tabIndex={0}
                role="button"
                aria-label={`${p.name} — ${p.desc} Opens the Syvorix AI assistant.`}
                onClick={() => askAboutProduct(p)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    askAboutProduct(p);
                  }
                }}
                className={cardClass}
                {...motionProps}
              >
                {body}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
