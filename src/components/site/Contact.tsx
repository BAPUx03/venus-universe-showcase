import { useState } from "react";
import { z } from "zod";
import { Phone, MapPin, Send } from "lucide-react";
import { notifyLead } from "@/lib/notifyLead";
import { Section } from "./Section";
import { OtpModal } from "./OtpModal";
import type { SiteContent } from "@/content/defaultContent";
import { trackEvent } from "@/lib/analytics";

const schema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(60),
  last_name: z.string().trim().min(1, "Last name is required").max(60),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{10,15}$/, "Enter a valid number with country code"),
  requirement: z.string().trim().min(1, "Select your requirement").max(100),
  budget: z.string().trim().min(1, "Select your budget").max(100),
  message: z.string().trim().min(1, "Message is required").max(800),
});

const REQUIREMENTS = ["4 BHK", "Larger-format residence", "Jodi / Duplex / Penthouse — if available", "Investment"];
const BUDGETS = ["₹2 Cr – ₹3 Cr", "₹4 Cr – ₹5 Cr", "₹6 Cr – ₹7 Cr", "₹8 Cr – ₹10 Cr", "₹10 Cr+"];

export function Contact({
  contact,
  projectName,
}: {
  contact: SiteContent["contact"];
  projectName?: string;
}) {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    requirement: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [err, setErr] = useState("");
  const [otpOpen, setOtpOpen] = useState(false);
  type Lead = {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    requirement: string;
    budget: string;
    message?: string;
    source: string;
  };
  const [pendingLead, setPendingLead] = useState<Lead | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setErr(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setErr("");
    const lead = {
      requirement: projectName
        ? `${parsed.data.requirement} — ${projectName}`
        : parsed.data.requirement,
      budget: parsed.data.budget,
      first_name: parsed.data.first_name,
      last_name: parsed.data.last_name,
      email: parsed.data.email,
      phone: parsed.data.phone.startsWith("+")
        ? parsed.data.phone
        : parsed.data.phone.length === 10
          ? `+91${parsed.data.phone}`
          : `+${parsed.data.phone}`,
      message:
        [projectName ? `Project: ${projectName}` : "", parsed.data.message?.trim() || ""]
          .filter(Boolean)
          .join(" | ") || undefined,
      source: "contact_form",
    };
    setPendingLead(lead);
    trackEvent("otp_start", {
      cta: "contact_form",
      page_type: projectName ? "project_or_hub" : "homepage",
    });
    setOtpOpen(true);
  };

  const onVerified = async () => {
    if (!pendingLead) return;
    setOtpOpen(false);
    setStatus("sending");
    try {
      await notifyLead(pendingLead);
      trackEvent("otp_success", {
        cta: "contact_form",
        page_type: projectName ? "project_or_hub" : "homepage",
      });
      trackEvent("generate_lead", {
        cta: "contact_form",
        page_type: projectName ? "project_or_hub" : "homepage",
      });
      if (typeof window !== "undefined" && (window as { fbq?: (...a: unknown[]) => void }).fbq) {
        (window as { fbq?: (...a: unknown[]) => void }).fbq!("track", "Lead");
      }
    } catch {
      setStatus("error");
      setErr("Something went wrong. Please call us directly.");
      return;
    }
    setStatus("sent");
    setForm({ first_name: "", last_name: "", email: "", phone: "", requirement: "", budget: "", message: "" });
    setPendingLead(null);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        projectName ? (
          <>
            Enquire about <span className="text-gradient-gold italic">{projectName}.</span>
          </>
        ) : (
          <>
            Begin the <span className="text-gradient-gold italic">conversation.</span>
          </>
        )
      }
      className="bg-charcoal"
    >
      <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-5">
          <ContactRow
            icon={<Phone size={16} />}
            label="Phone"
            value={contact.phone}
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            onClick={() => trackEvent("phone_click", { cta: "contact_phone" })}
          />
          <ContactRow icon={<MapPin size={16} />} label="Enquiry office" value={contact.address} />
          {projectName ? (
            <p className="text-xs text-muted-foreground">
              Appointments for {projectName} are arranged after your enquiry.
            </p>
          ) : null}
          <div className="luxe-border bg-card/60 p-5">
            <p className="text-[11px] uppercase tracking-[0.25em] text-gold mb-2">
              {projectName ? "Project viewing" : "Visit Hours"}
            </p>
            {projectName ? (
              <p className="text-ivory/85 text-sm leading-relaxed">
                Ask our team to arrange a viewing or share the latest project information.
              </p>
            ) : (
              <p className="text-ivory/85 text-sm leading-relaxed">
                Open all 7 days · 10:00 AM – 8:00 PM
              </p>
            )}
            <div className="mt-3 inline-flex items-center gap-2 border border-gold/40 bg-gold/10 px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-gold">
                Site Visits — By Appointment Only
              </span>
            </div>
            <p className="mt-2 text-[12px] text-ivory/60 leading-relaxed">
              Share your preferred time and our concierge will coordinate the project walkthrough
              with you.
            </p>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="lg:col-span-3 bg-card/70 luxe-border p-6 md:p-9 grid sm:grid-cols-2 gap-3"
        >
          <Input
            label="First Name *"
            value={form.first_name}
            onChange={(v) => setForm({ ...form, first_name: v })}
          />
          <Input
            label="Last Name *"
            value={form.last_name}
            onChange={(v) => setForm({ ...form, last_name: v })}
          />
          <Input
            label="Email *"
            type="email"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
          />
          <Input
            label="Phone with country code *"
            value={form.phone}
            onChange={(v) => setForm({ ...form, phone: v.replace(/[^+\d]/g, "").slice(0, 16) })}
          />
          <SelectInput
            label="Requirement *"
            value={form.requirement}
            options={REQUIREMENTS}
            onChange={(v) => setForm({ ...form, requirement: v })}
          />
          <SelectInput
            label="Budget (INR) *"
            value={form.budget}
            options={BUDGETS}
            onChange={(v) => setForm({ ...form, budget: v })}
          />
          <label className="sm:col-span-2 block">
            <span className="block text-[10.5px] uppercase tracking-[0.22em] text-ivory/60 mb-1.5">
              Message *
            </span>
            <textarea
              rows={4}
              required
              aria-required="true"
              value={form.message}
              maxLength={800}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-input/60 border border-border px-3.5 py-3 text-sm text-ivory focus:outline-none focus:border-gold transition resize-none"
            />
          </label>
          {err && <div className="sm:col-span-2 text-[12px] text-destructive">{err}</div>}
          {status === "sent" ? (
            <div className="sm:col-span-2 py-3.5 text-center bg-gold/15 border border-gold/40 text-gold text-[12.5px] uppercase tracking-[0.22em]">
              Thank you — our team will be in touch shortly.
            </div>
          ) : (
            <button
              type="submit"
              disabled={status === "sending"}
              className="sm:col-span-2 mt-1 inline-flex items-center justify-center gap-2 py-3.5 bg-gradient-gold text-black font-semibold uppercase tracking-[0.22em] text-[12px] shadow-gold hover:brightness-110 disabled:opacity-60 transition"
            >
              <Send size={14} /> {status === "sending" ? "Sending…" : "Send Enquiry"}
            </button>
          )}
        </form>
      </div>
      <OtpModal
        open={otpOpen}
        phone={pendingLead?.phone ?? ""}
        onVerified={onVerified}
      />
    </Section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  onClick?: () => void;
}) {
  const content = (
    <div className="flex items-start gap-4 p-5 luxe-border bg-card/60 hover:bg-card transition">
      <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold/10 text-gold border border-gold/30">
        {icon}
      </span>
      <div>
        <div className="text-[10.5px] uppercase tracking-[0.25em] text-muted-foreground">
          {label}
        </div>
        <div className="mt-1 text-ivory/90 text-sm leading-relaxed">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} onClick={onClick} className="block">
      {content}
    </a>
  ) : (
    content
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[10.5px] uppercase tracking-[0.22em] text-ivory/60 mb-1.5">
        {label}
      </span>
      <input
        type={type}
        required
        aria-required="true"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-input/60 border border-border px-3.5 py-3 text-sm text-ivory focus:outline-none focus:border-gold transition"
      />
    </label>
  );
}

function SelectInput({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="block text-[10.5px] uppercase tracking-[0.22em] text-ivory/60 mb-1.5">
        {label}
      </span>
      <select
        required
        aria-required="true"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full bg-input/60 border border-border px-3.5 py-3 text-sm text-ivory focus:outline-none focus:border-gold transition"
      >
        <option value="" disabled>Select {label}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}
