// components/sections/FinalCTA.tsx
import { ArrowRight } from "lucide-react";
import { CALENDAR_URL, CTA_LABEL } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="py-32 px-6 bg-accent">
      <div className="max-w-[800px] mx-auto text-center">
        <h2 className="text-[26px] md:text-2xl font-display font-semibold uppercase tracking-tight text-ink mb-8">
          Ready to build with AI that ships?
        </h2>
        <a
          href={CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-pill bg-ink text-[#FAF6EE] font-semibold transition duration-300 hover:-translate-y-px hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {CTA_LABEL} <ArrowRight size={18} aria-hidden="true" />
        </a>
        <p className="text-xs text-ink/75 mt-4">
          Milestone-based payments you never pay for work you haven&apos;t seen.
        </p>
      </div>
    </section>
  );
}
