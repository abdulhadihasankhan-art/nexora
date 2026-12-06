// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/hooks/useTheme";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingAIWidget } from "@/components/ai-widget/FloatingAIWidget";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF6EE",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AI Automation & Chatbot Development Agency | Syvorix Technologies",
  description:
    "We build custom AI chatbots, WhatsApp automation & software for growing businesses shipped fast by founders, not agencies. Book a free strategy call.",
  keywords: [
    "AI chatbot development company",
    "WhatsApp automation for business",
    "custom AI automation services",
    "hire AI developers",
    "AI automation agency",
  ],
  openGraph: {
    title: "AI Automation & Chatbot Development Agency | Syvorix Technologies",
    description:
      "Custom AI chatbots, WhatsApp automation, and software for growing businesses shipped fast by founders, not agencies.",
    url: SITE_URL,
    siteName: "Syvorix Technologies",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation & Chatbot Development Agency | Syvorix Technologies",
    description:
      "Custom AI chatbots, WhatsApp automation, and software for growing businesses shipped fast by founders.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Syvorix Technologies",
  url: SITE_URL,
  logo: `${SITE_URL}/logo/syvorix-mark.png`,
  sameAs: [
    "https://twitter.com/nexoratech",
    "https://linkedin.com/company/nexoratech",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="font-body">
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
          <FloatingAIWidget />
          <StickyMobileCTA />
        </ThemeProvider>
      </body>
    </html>
  );
}
