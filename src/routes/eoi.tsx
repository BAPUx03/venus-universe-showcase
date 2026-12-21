import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { ArrowLeft, ShieldCheck, Lock, CheckCircle2, Loader2, PlayCircle, X } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { notifyLead } from "@/lib/notifyLead";
import { trackEvent } from "@/lib/analytics";
import { OtpModal } from "@/components/site/OtpModal";

export const Route = createFileRoute("/eoi")({
  head: () => ({
    meta: [
      { title: "Book a Premium 4 BHK | The Universe by Venus" },
      { name: "description", content: "Pay a fully refundable ₹5,00,000 token to secure priority allotment for a premium 4 BHK at The Universe by Venus, Nehrunagar." },
      { name: "keywords", content: "The Universe by Venus booking, token booking Nehrunagar, 4 BHK pre launch Ahmedabad, refundable token Ahmedabad" },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: "Book Your Unit — The Universe by Venus · ₹5L Refundable Token" },
      { property: "og:description", content: "Lock priority allotment and pre-launch pricing on a premium 4 BHK residence in Nehrunagar, Ahmedabad." },
      { property: "og:url", content: "https://venusuniverse.in/eoi" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Book Your Unit — The Universe by Venus · ₹5L Refundable Token" },
      { name: "twitter:description", content: "Lock priority allotment and pre-launch pricing on a premium 4 BHK residence in Nehrunagar, Ahmedabad." },
    ],
    links: [{ rel: "canonical", href: "https://venusuniverse.in/eoi" }],
  }),
  component: EoiPage,
});

function ytEmbed(url: string): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`;
  return url;
}

const eoiSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(100),
  last_name: z.string().trim().min(1, "Last name is required").max(100),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => /^\+?[0-9\s()-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, "")),
      "Enter a valid phone number",
    ),
  requirement: z.string().trim().min(1, "Configuration is required").max(200),
  budget: z.string().trim().min(1, "Budget is required").max(200),
});

function EoiPage() {
  const { content } = useSiteContent();
  const eoi = content.eoi;
  const brand = content.brand;
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", requirement: "", budget: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const [videoOpen, setVideoOpen] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const embed = ytEmbed(eoi.videoUrl);

  const normalizedPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    if (raw.trim().startsWith("+")) return `+${digits}`;
    if (digits.length === 10) return `+91${digits}`;
    return `+${digits}`;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    const parsed = eoiSchema.safeParse(form);
    if (!parsed.success) {
      setErr(parsed.error.issues[0]?.message ?? "Please fill all required fields.");
      return;
    }
    trackEvent("otp_start", { cta: "eoi_form", page_type: "eoi" });
    setOtpOpen(true);
  };

  const onVerified = async () => {
    setOtpOpen(false);
    setSubmitting(true);
    try {
      const payload = {
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim() || "—",
        email: form.email.trim(),
        phone: normalizedPhone(form.phone),
        requirement: form.requirement,
        budget: `${form.budget} · Token ${eoi.amountLabel}`,
        source: "eoi_form",
      };
      await notifyLead(payload);
      trackEvent("otp_success", { cta: "eoi_form", page_type: "eoi" });
      trackEvent("generate_lead", { cta: "eoi_form", page_type: "eoi" });
      if (typeof window !== "undefined" && (window as { fbq?: (...a: unknown[]) => void }).fbq) {
        (window as { fbq?: (...a: unknown[]) => void }).fbq!("track", "Lead");
      }
      setDone(true);
    } catch (e2) {
      setErr((e2 as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background noise-overlay">
      {/* Header */}
      <header className="border-b border-white/10 bg-charcoal/85 backdrop-blur-md sticky top-0 z-30">
        <div className="container-luxe py-4 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-ivory/70 hover:text-gold transition">
            <ArrowLeft size={16} /> Back to {brand.name}
          </Link>
          <div className="inline-flex items-center gap-1.5 text-[11px] text-ivory/60">
            <Lock size={12} /> Secure Checkout
          </div>
        </div>
      </header>

      <main className="container-luxe py-10 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase text-black" style={{ background: "var(--accent-red)" }}>
            {eoi.eyebrow}
          </span>
          <h1 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold leading-[1.1] mt-4 text-ivory">
            {eoi.title}
          </h1>
          <p className="mt-4 text-base text-muted-foreground">{eoi.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-6 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-card rounded-2xl shadow-luxe border border-gold/20 p-7 md:p-9"
          >
            {done ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-400/10 border border-emerald-400/30 flex items-center justify-center">
                  <CheckCircle2 className="text-emerald-400" size={32} />
                </div>
                <h2 className="font-display text-2xl font-bold mt-5 text-ivory">Thank you!</h2>
                <p className="mt-2 text-muted-foreground text-sm">
                  Our advisor will call you shortly to complete the Token Price payment of <strong className="text-ivory">{eoi.amountLabel}</strong> and confirm your priority allotment.
                </p>
                <div className="mt-6 p-4 rounded-lg bg-background/60 border border-white/10 text-[12.5px] text-muted-foreground">
                  Online payment gateway will be enabled shortly. For now, our team will guide you through the secure payment process over a call.
                </div>
                <Link to="/" className="mt-6 inline-block text-[13px] font-semibold underline text-ivory/70 hover:text-gold">
                  ← Back to home
                </Link>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <h2 className="font-display text-xl font-bold text-ivory">Book Your Unit</h2>
                <p className="text-[13px] text-muted-foreground -mt-2">Fill your details — we'll guide you through the secure Token Price payment.</p>

                <div className="grid grid-cols-2 gap-3">
                   <Input label="First Name *" value={form.first_name} onChange={(v) => setForm({ ...form, first_name: v })} />
                   <Input label="Last Name *" value={form.last_name} onChange={(v) => setForm({ ...form, last_name: v })} />
                </div>
                <Input label="Email *" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                <Input label="Phone *" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                <div>
                  <label htmlFor="eoi-configuration" className="block text-[11px] uppercase tracking-[0.18em] text-ivory/60 font-semibold mb-1.5">Configuration</label>
                  <select
                    id="eoi-configuration"
                     required
                    value={form.requirement}
                    onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-md border border-border text-sm text-ivory bg-input/60 focus:outline-none focus:border-gold transition"
                  >
                    <option value="" disabled>Select configuration</option>
                    <option>4 BHK</option>
                    <option>Larger-format residence</option>
                    <option>Jodi / Duplex / Penthouse — if available</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="eoi-budget" className="block text-[11px] uppercase tracking-[0.18em] text-ivory/60 font-semibold mb-1.5">Budget (INR) *</label>
                  <select
                    id="eoi-budget"
                    required
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-md border border-border text-sm text-ivory bg-input/60 focus:outline-none focus:border-gold transition"
                  >
                    <option value="" disabled>Select budget</option>
                    <option>₹2 Cr – ₹3 Cr</option>
                    <option>₹4 Cr – ₹5 Cr</option>
                    <option>₹6 Cr – ₹7 Cr</option>
                    <option>₹8 Cr – ₹10 Cr</option>
                    <option>₹10 Cr+</option>
                  </select>
                </div>

                {err && <div className="text-[12.5px] text-destructive bg-destructive/10 border border-destructive/30 px-3 py-2 rounded">{err}</div>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-md text-black font-semibold text-[13px] uppercase tracking-[0.14em] shadow-gold hover:brightness-110 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: "linear-gradient(135deg, var(--accent-red), var(--accent-red-deep))" }}
                >
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <Lock size={14} />}
                  {submitting ? "Booking your unit…" : `Pay ${eoi.amountLabel} Token`}
                </button>
                <p className="text-[11px] text-center text-muted-foreground">
                  By proceeding you agree to our terms. Payment is 100% refundable.
                </p>
              </form>
            )}
          </motion.div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-charcoal-soft to-charcoal rounded-2xl border border-gold/20 p-7">
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-semibold">Token Price</div>
              <div className="font-display text-4xl font-bold mt-1 text-gradient-gold">{eoi.amountLabel}</div>
              <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-400/10 text-emerald-300 border border-emerald-400/30">
                <ShieldCheck size={12} /> {eoi.refundNote}
              </div>

              <div className="mt-6 space-y-3">
                {eoi.benefits.slice(0, 4).map((b, i) => (
                  <div key={i} className="flex gap-2.5">
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-gold" />
                    <div>
                      <div className="text-[13px] font-semibold text-ivory">{b.title}</div>
                      <div className="text-[11.5px] text-muted-foreground leading-snug">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {embed && eoi.videoEnabled && (
                <button
                  onClick={() => setVideoOpen(true)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md text-[12.5px] font-semibold border-2 border-gold/30 text-ivory hover:bg-gold/10 hover:border-gold transition"
                >
                  <PlayCircle size={15} className="text-gold" /> {eoi.videoTitle}
                </button>
              )}
            </div>

            {/* Watch: What is EOI? — admin-controlled video card */}
            {embed && eoi.videoEnabled && (
              <div className="bg-gradient-to-br from-charcoal-soft to-charcoal rounded-2xl border border-gold/20 p-6 overflow-hidden">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-[0.16em] uppercase text-black" style={{ background: "var(--accent-red)" }}>
                  {eoi.videoEyebrow}
                </span>
                <h3 className="font-display text-xl font-bold mt-3 text-ivory">{eoi.videoHeading}</h3>
                <p className="mt-2 text-[13px] text-muted-foreground leading-relaxed">{eoi.videoDescription}</p>

                {/* Thumbnail / play preview */}
                <button
                  onClick={() => setVideoOpen(true)}
                  className="mt-4 group relative block w-full aspect-video rounded-xl overflow-hidden border border-white/10 bg-black/90"
                  aria-label={eoi.videoCtaText}
                >
                  <iframe
                    src={embed.replace("autoplay=1", "autoplay=0")}
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-90 group-hover:opacity-100 transition"
                    title={eoi.videoTitle}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex items-end justify-center pb-4 group-hover:from-black/40 transition">
                    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 text-black font-semibold text-[12px] shadow-lg group-hover:scale-105 transition">
                      <PlayCircle size={16} className="text-[var(--accent-red)]" /> {eoi.videoCtaText}
                    </div>
                  </div>
                </button>
              </div>
            )}

            <div className="bg-card rounded-2xl border border-white/10 p-5 flex items-start gap-3">
              <Lock size={16} className="shrink-0 mt-0.5 text-ivory/60" />
              <div className="text-[12px] text-muted-foreground leading-relaxed">
                Your information is encrypted and secure. Payment will be processed via certified payment gateway. Token Price is fully refundable as per terms.
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {videoOpen && embed && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setVideoOpen(false)}>
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setVideoOpen(false)} className="absolute -top-12 right-0 text-white/80 hover:text-white inline-flex items-center gap-1.5 text-sm">
              Close <X size={16} />
            </button>
            <iframe src={embed} className="w-full h-full" allow="autoplay; encrypted-media" allowFullScreen title={eoi.videoTitle} />
          </div>
        </div>
      )}

      <OtpModal
        open={otpOpen}
        phone={normalizedPhone(form.phone)}
        onVerified={onVerified}
      />
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  const id = `eoi-${label.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
  return (
    <div>
      <label htmlFor={id} className="block text-[11px] uppercase tracking-[0.18em] text-ivory/60 font-semibold mb-1.5">{label}</label>
      <input
        id={id}
        type={type}
       required
       aria-required="true"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3.5 py-3 rounded-md border border-border text-sm text-ivory bg-input/60 focus:outline-none focus:border-gold transition"
      />
    </div>
  );
}
