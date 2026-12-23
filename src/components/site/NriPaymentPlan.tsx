import { ArrowRight } from "lucide-react";
import { NRI_PAYMENT_PLAN } from "@/lib/seo/venusProjects";
import { trackEvent } from "@/lib/analytics";

/** NRI-only 20:80 plan card. Expects a #contact enquiry form on the same page. */
export function NriPaymentPlan({ headingLevel: Heading = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <div className="grid gap-6 rounded-xl border border-gold/50 bg-card p-6 sm:p-8 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
      <p
        aria-hidden="true"
        className="font-display text-6xl leading-none text-gradient-gold md:text-7xl"
      >
        {NRI_PAYMENT_PLAN.ratio}
      </p>
      <div>
        <p className="eyebrow">Only for NRI buyers</p>
        <Heading className="mt-2 font-display text-2xl leading-tight text-ivory md:text-3xl">
          {NRI_PAYMENT_PLAN.name}
        </Heading>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory/85">{NRI_PAYMENT_PLAN.summary}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {NRI_PAYMENT_PLAN.terms}
        </p>
        <a
          href="#contact"
          onClick={() => trackEvent("cta_click", { cta: "nri_20_80_plan" })}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md px-6 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
          style={{ background: "var(--accent-red)" }}
        >
          Ask about the 20:80 plan <ArrowRight size={15} />
        </a>
      </div>
    </div>
  );
}
