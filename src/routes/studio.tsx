import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { defaultContent, type SiteContent } from "@/content/defaultContent";
import { saveSiteContentKey, useSiteContent } from "@/hooks/useSiteContent";
import { Upload, Save, ArrowLeft, Loader2, Plus, Trash2, LogOut, Image as ImageIcon, TrendingUp, RefreshCw, Sparkles, Check, X, ExternalLink } from "lucide-react";
import { getSeoDashboard, type SeoDashboardData } from "@/lib/seo/seo-dashboard.functions";
import { runAutoSeoAgent, type AutoSeoSuggestion } from "@/lib/seo/auto-seo-agent.functions";
import { getCompetitorDetail, type CompetitorDetail } from "@/lib/seo/competitor-detail.functions";

import { adminLogin } from "@/lib/admin/auth.functions";

const AUTH_KEY = "venus_admin_token_v1";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Admin · Venus Universe" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Studio,
});

function Studio() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem(AUTH_KEY)) setAuthed(true);
  }, []);

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background">
        <form
          method="post"
          action=""
          onSubmit={async (e) => {
            e.preventDefault();
            setErr("");
            setSubmitting(true);
            try {
              const res = await adminLogin({ data: { email, password: pass } });
              sessionStorage.setItem(AUTH_KEY, res.token);
              setAuthed(true);
            } catch (ex) {
              setErr(ex instanceof Error ? ex.message : "Sign-in failed.");
            } finally {
              setSubmitting(false);
            }
          }}
          className="w-full max-w-sm bg-card luxe-border p-8"
        >
          <span className="eyebrow">Admin Login</span>
          <h1 className="font-display text-2xl mt-2 text-ivory">Venus Universe</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to manage the site.</p>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="username"
            required
            className="mt-5 w-full bg-input/60 border border-border px-3.5 py-3 text-sm text-ivory focus:outline-none focus:border-gold"
          />
          <input
            type="password"
            name="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Password"
            autoComplete="current-password"
            required
            className="mt-3 w-full bg-input/60 border border-border px-3.5 py-3 text-sm text-ivory focus:outline-none focus:border-gold"
          />
          {err && <div className="mt-2 text-[12px] text-destructive">{err}</div>}
          <button
            type="submit"
            disabled={submitting}
            className="mt-4 w-full py-3 bg-gradient-gold text-charcoal-deep font-semibold uppercase tracking-[0.22em] text-[12px] shadow-gold cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    );
  }

  return <AdminPanel onLogout={() => { sessionStorage.removeItem(AUTH_KEY); setAuthed(false); }} />;
}


const SECTIONS = [
  { key: "seo", label: "SEO & Robots" },
  { key: "brand", label: "Brand & RERA" },
  { key: "contact", label: "Contact & Map" },
  { key: "hero", label: "Hero" },
  { key: "about", label: "About + Stats" },
  { key: "highlights", label: "Highlights" },
  { key: "eoi", label: "Website Price Enquiry" },
  { key: "masterPlan", label: "Master Plan" },
  { key: "residences", label: "Residences" },
  { key: "amenities", label: "Amenities" },
  { key: "location", label: "Location & Nearby" },
  { key: "gallery", label: "Gallery" },
  { key: "brochure", label: "Brochure" },
  { key: "trust", label: "Testimonials & Awards" },
] as const;

type SectionKey = (typeof SECTIONS)[number]["key"];

/** Recursively guarantee that `value` has the same shape as `defaults`.
 *  - Missing keys are filled from defaults.
 *  - Wrong types (e.g. saved string where default is array/object) are replaced with defaults.
 *  - Arrays of objects: each item is shape-merged against the first default item. */
function ensureShape<T>(_section: SectionKey, value: unknown, defaults?: unknown): T {
  // First call: look up defaults from defaultContent for this section.
  const def = defaults === undefined ? (defaultContent as Record<string, unknown>)[_section] : defaults;
  if (Array.isArray(def)) {
    if (!Array.isArray(value)) return structuredClone(def) as T;
    const template = def[0];
    if (template && typeof template === "object" && !Array.isArray(template)) {
      return value.map((item) => ensureShape(_section, item, template)) as T;
    }
    return value as T;
  }
  if (def && typeof def === "object") {
    const out: Record<string, unknown> = {};
    const v = (value && typeof value === "object" && !Array.isArray(value)) ? (value as Record<string, unknown>) : {};
    for (const k of Object.keys(def as Record<string, unknown>)) {
      const dv = (def as Record<string, unknown>)[k];
      out[k] = k in v ? ensureShape(_section, v[k], dv) : structuredClone(dv);
    }
    // Preserve any extra keys the user may have saved
    for (const k of Object.keys(v)) if (!(k in out)) out[k] = v[k];
    return out as T;
  }
  return (value === undefined || value === null ? def : value) as T;
}

function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const { content, loading } = useSiteContent();
  const [active, setActive] = useState<SectionKey>("hero");
  const [tab, setTab] = useState<"content" | "leads" | "seo">("content");
  const [draft, setDraft] = useState<unknown>(null);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [leads, setLeads] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    if (loading) return;
    // Ensure draft always has the full default structure merged with current content.
    // Prevents editors from crashing if the saved DB row is missing arrays/keys.
    setDraft(structuredClone(ensureShape(active, content[active])));
    setSavedAt(null);
  }, [active, loading, content]);

  useEffect(() => {
    if (tab !== "leads") return;
    (async () => {
      const { data } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      setLeads(data ?? []);
    })();
  }, [tab]);

  const save = async () => {
    if (draft === null) return;
    setSaving(true);
    try {
      await saveSiteContentKey(active, draft);
      setSavedAt(new Date().toLocaleTimeString());
    } catch (e) {
      alert("Save failed: " + (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const reset = () => {
    if (!confirm("Reset this section to defaults? Your edits will be lost.")) return;
    setDraft(structuredClone(defaultContent[active]));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 bg-charcoal-deep/95 backdrop-blur-xl border-b border-border">
        <div className="container-luxe py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-ivory/80 hover:text-gold transition" aria-label="Back to site">
              <ArrowLeft size={18} />
            </Link>
            <span className="font-display text-lg text-ivory">
              Venus <span className="text-gradient-gold italic">Admin</span>
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <SiteModeToggle />
            <button
              onClick={() => setTab("content")}
              className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] border transition ${
                tab === "content" ? "border-gold text-gold" : "border-border text-ivory/70 hover:text-gold"
              }`}
            >
              Content
            </button>
            <button
              onClick={() => setTab("leads")}
              className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] border transition ${
                tab === "leads" ? "border-gold text-gold" : "border-border text-ivory/70 hover:text-gold"
              }`}
            >
              Leads
            </button>
            <button
              onClick={() => setTab("seo")}
              className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] border transition ${
                tab === "seo" ? "border-gold text-gold" : "border-border text-ivory/70 hover:text-gold"
              }`}
            >
              SEO
            </button>
            <button
              onClick={onLogout}
              className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 text-[11px] uppercase tracking-[0.2em] border border-border text-ivory/70 hover:text-destructive hover:border-destructive transition"
            >
              <LogOut size={12} /> Logout
            </button>
          </div>
        </div>
      </header>

      {tab === "content" ? (
        <div className="container-luxe py-8 grid lg:grid-cols-[240px_1fr] gap-6">
          <aside className="space-y-1">
            {SECTIONS.map((s) => (
              <button
                key={s.key}
                onClick={() => setActive(s.key)}
                className={`w-full text-left px-4 py-2.5 text-sm border-l-2 transition ${
                  active === s.key
                    ? "border-gold bg-card text-ivory"
                    : "border-transparent text-ivory/70 hover:text-gold hover:bg-card/50"
                }`}
              >
                {s.label}
              </button>
            ))}
          </aside>

          <main className="bg-card luxe-border p-5 md:p-7">
            <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
              <div>
                <span className="eyebrow">Editing</span>
                <h2 className="font-display text-2xl text-ivory mt-1">
                  {SECTIONS.find((s) => s.key === active)?.label}
                </h2>
                <p className="text-[12px] text-muted-foreground mt-1">
                  Edit fields below. Click Save to publish — changes appear live on the site.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={reset}
                  className="px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] border border-border hover:border-gold hover:text-gold transition"
                >
                  Reset
                </button>
                <button
                  onClick={save}
                  disabled={saving || draft === null}
                  className="inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.22em] bg-gradient-gold text-charcoal-deep font-semibold disabled:opacity-50"
                >
                  {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
                  Save
                </button>
              </div>
            </div>
            {savedAt && (
              <div className="text-[11px] text-gold mb-4 px-3 py-2 border border-gold/30 bg-gold/5">
                ✓ Saved at {savedAt}. <Link to="/" className="underline">View site</Link> (refresh to see changes).
              </div>
            )}

            {loading || draft === null ? (
              <div className="py-20 text-center text-muted-foreground"><Loader2 className="inline animate-spin" /> Loading…</div>
            ) : (
              <SectionEditor section={active} value={draft} onChange={setDraft} />
            )}
          </main>
        </div>
      ) : tab === "leads" ? (
        <LeadsTab leads={leads} />
      ) : (
        <SeoTab />
      )}
    </div>
  );
}

/* -------------------- Site Mode Toggle -------------------- */

function SiteModeToggle() {
  const [mode, setMode] = useState<"site" | "coming_soon" | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("site_content")
        .select("value")
        .eq("key", "siteMode")
        .maybeSingle();
      const m = (data?.value as { mode?: string } | null)?.mode;
      setMode(m === "coming_soon" ? "coming_soon" : "site");
    })();
  }, []);

  const update = async (next: "site" | "coming_soon") => {
    if (next === mode || saving) return;
    setSaving(true);
    const prev = mode;
    setMode(next);
    try {
      await saveSiteContentKey("siteMode", { mode: next });
      try { window.localStorage.setItem("venus_site_mode_v1", next); } catch { /* ignore */ }
    } catch (e) {
      setMode(prev);
      alert("Failed to update mode: " + (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="inline-flex items-center border border-border overflow-hidden mr-2" role="group" aria-label="Site mode">
      <span className="px-2.5 py-2 text-[10px] uppercase tracking-[0.2em] text-ivory/50 bg-charcoal-deep/60 border-r border-border">Mode</span>
      <button
        onClick={() => update("site")}
        disabled={saving || mode === null}
        className={`px-3 py-2 text-[11px] uppercase tracking-[0.2em] transition ${
          mode === "site" ? "bg-gradient-gold text-charcoal-deep font-semibold" : "text-ivory/70 hover:text-gold"
        }`}
      >
        Site
      </button>
      <button
        onClick={() => update("coming_soon")}
        disabled={saving || mode === null}
        className={`px-3 py-2 text-[11px] uppercase tracking-[0.2em] border-l border-border transition ${
          mode === "coming_soon" ? "bg-gradient-gold text-charcoal-deep font-semibold" : "text-ivory/70 hover:text-gold"
        }`}
      >
        Coming Soon
      </button>
    </div>
  );
}

/* -------------------- Section Editor Router -------------------- */

function SectionEditor({ section, value, onChange }: { section: SectionKey; value: unknown; onChange: (v: unknown) => void }) {
  switch (section) {
    case "seo": return <SeoEditor value={value as SiteContent["seo"]} onChange={onChange} />;
    case "brand": return <BrandEditor value={value as SiteContent["brand"]} onChange={onChange} />;
    case "contact": return <ContactEditor value={value as SiteContent["contact"]} onChange={onChange} />;
    case "hero": return <HeroEditor value={value as SiteContent["hero"]} onChange={onChange} />;
    case "about": return <AboutEditor value={value as SiteContent["about"]} onChange={onChange} />;
    case "highlights": return <HighlightsEditor value={value as SiteContent["highlights"]} onChange={onChange} />;
    case "eoi": return <EoiEditor value={value as SiteContent["eoi"]} onChange={onChange} />;
    case "masterPlan": return <MasterPlanEditor value={value as SiteContent["masterPlan"]} onChange={onChange} />;
    case "residences": return <ResidencesEditor value={value as SiteContent["residences"]} onChange={onChange} />;
    case "amenities": return <AmenitiesEditor value={value as SiteContent["amenities"]} onChange={onChange} />;
    case "location": return <LocationEditor value={value as SiteContent["location"]} onChange={onChange} />;
    case "gallery": return <GalleryEditor value={value as SiteContent["gallery"]} onChange={onChange} />;
    case "brochure": return <BrochureEditor value={value as SiteContent["brochure"]} onChange={onChange} />;
    case "trust": return <TrustEditor value={value as SiteContent["trust"]} onChange={onChange} />;
  }
}

/* -------------------- Reusable Inputs -------------------- */

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70 mb-1.5">{label}</div>
      {children}
      {hint && <div className="text-[11px] text-muted-foreground mt-1">{hint}</div>}
    </label>
  );
}

function TextInput({ value, onChange, placeholder, type = "text" }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-charcoal-deep border border-border px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold"
    />
  );
}

function TextArea({ value, onChange, rows = 4, placeholder }: { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  return (
    <textarea
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      placeholder={placeholder}
      className="w-full bg-charcoal-deep border border-border px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold resize-y"
    />
  );
}

function ImageField({ label, value, onChange, accept = "image/*", folder, hint }: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  folder: string;
  hint?: string;
}) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File) => {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop() ?? "bin";
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from("venus-media").upload(path, file, { upsert: false, contentType: file.type });
      if (error) throw error;
      const { data } = supabase.storage.from("venus-media").getPublicUrl(path);
      onChange(data.publicUrl);
    } catch (e) {
      alert("Upload failed: " + (e as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const isVideo = accept.includes("video") || /\.(mp4|webm|mov)(\?|$)/i.test(value || "");

  return (
    <Field label={label} hint={hint}>
      <div className="flex gap-3 items-start">
        <div className="w-28 h-20 shrink-0 border border-border bg-charcoal-deep flex items-center justify-center overflow-hidden">
          {value ? (
            isVideo ? (
              <video src={value} className="w-full h-full object-cover" muted />
            ) : (
              <img src={value} alt="" className="w-full h-full object-cover" />
            )
          ) : (
            <ImageIcon size={22} className="text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 space-y-2">
          <TextInput value={value} onChange={onChange} placeholder="https://… or upload below" />
          <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] border border-border hover:border-gold hover:text-gold transition">
            {uploading ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
            {uploading ? "Uploading…" : "Upload File"}
            <input
              type="file"
              accept={accept}
              className="hidden"
              disabled={uploading}
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }}
            />
          </label>
        </div>
      </div>
    </Field>
  );
}

function ListControls({ onAdd, onRemove, canRemove = true, addLabel = "Add Item" }: { onAdd: () => void; onRemove?: () => void; canRemove?: boolean; addLabel?: string }) {
  return (
    <div className="flex items-center gap-2">
      {onRemove && (
        <button type="button" onClick={onRemove} disabled={!canRemove}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[10.5px] uppercase tracking-[0.2em] border border-border text-destructive hover:border-destructive disabled:opacity-40 transition">
          <Trash2 size={11} /> Remove
        </button>
      )}
      <button type="button" onClick={onAdd}
        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[10.5px] uppercase tracking-[0.2em] border border-border text-ivory/80 hover:border-gold hover:text-gold transition">
        <Plus size={11} /> {addLabel}
      </button>
    </div>
  );
}

/* -------------------- Section Editors -------------------- */

function SeoEditor({ value, onChange }: { value: SiteContent["seo"]; onChange: (v: SiteContent["seo"]) => void }) {
  const set = <K extends keyof SiteContent["seo"]>(k: K, v: SiteContent["seo"][K]) => onChange({ ...value, [k]: v });
  return (
    <div className="space-y-5">
      <div className="p-3 border border-gold/30 bg-gold/5 text-[12px] text-ivory/85">
        These settings control SEO for the homepage, social previews, <code className="text-gold">/robots.txt</code> and <code className="text-gold">/sitemap.xml</code>.
        Keep "Allow Indexing" ON to let Google and all bots/crawlers index the site.
      </div>
      <Field label="Site URL" hint="Your final live domain, e.g. https://venusuniverse.com">
        <TextInput value={value.siteUrl} onChange={(v) => set("siteUrl", v)} placeholder="https://yourdomain.com" />
      </Field>
      <Field label="Page Title" hint="Shown in browser tab and Google results (50-60 chars ideal)">
        <TextInput value={value.title} onChange={(v) => set("title", v)} />
      </Field>
      <Field label="Meta Description" hint="Shown under title in Google (150-160 chars ideal)">
        <TextArea value={value.description} onChange={(v) => set("description", v)} rows={3} />
      </Field>
      <Field label="Keywords" hint="Comma separated">
        <TextArea value={value.keywords} onChange={(v) => set("keywords", v)} rows={2} />
      </Field>
      <Field label="Author / Brand Name">
        <TextInput value={value.author} onChange={(v) => set("author", v)} />
      </Field>
      <Field label="Canonical URL" hint="Usually same as Site URL">
        <TextInput value={value.canonical} onChange={(v) => set("canonical", v)} />
      </Field>
      <Field label="Twitter Handle" hint="With @, e.g. @venusuniverse">
        <TextInput value={value.twitterHandle} onChange={(v) => set("twitterHandle", v)} />
      </Field>
      <ImageField label="Social Share Image (OG Image)" value={value.ogImage} onChange={(v) => set("ogImage", v)} folder="seo" hint="1200×630 recommended. Used for Facebook, LinkedIn, Twitter previews." />

      <div className="pt-4 border-t border-border">
        <span className="eyebrow">Analytics & Verification</span>
        <p className="text-[12px] text-muted-foreground mt-1 mb-4">
          Paste your IDs below — tags are auto-injected into every page. Leave blank to disable.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Google Analytics ID" hint="Format: G-XXXXXXXXXX (GA4)">
          <TextInput value={value.gaId ?? ""} onChange={(v) => set("gaId", v)} placeholder="G-XXXXXXXXXX" />
        </Field>
        <Field label="Google Tag Manager ID" hint="Format: GTM-XXXXXXX (optional)">
          <TextInput value={value.gtmId ?? ""} onChange={(v) => set("gtmId", v)} placeholder="GTM-XXXXXXX" />
        </Field>
      </div>
      <Field label="Google Search Console Verification" hint="Paste only the content value from the meta tag (not the full HTML)">
        <TextInput value={value.gscVerification ?? ""} onChange={(v) => set("gscVerification", v)} placeholder="abc123xyz..." />
      </Field>
      <Field label="Bing Webmaster Verification" hint="Paste only the content value from the meta tag">
        <TextInput value={value.bingVerification ?? ""} onChange={(v) => set("bingVerification", v)} placeholder="abc123..." />
      </Field>
      <Field label="Facebook Pixel ID" hint="Optional — for Meta Ads conversion tracking">
        <TextInput value={value.facebookPixelId ?? ""} onChange={(v) => set("facebookPixelId", v)} placeholder="1234567890" />
      </Field>

      <Field label="Allow Indexing">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={value.allowIndexing !== false}
            onChange={(e) => set("allowIndexing", e.target.checked)}
            className="w-4 h-4 accent-gold"
          />
          <span className="text-sm text-ivory/85">
            Allow all search engines and bots to crawl & index (recommended)
          </span>
        </label>
        <div className="text-[11px] text-muted-foreground mt-1">
          When ON: <code className="text-gold">/robots.txt</code> serves <code>Allow: /</code> for all bots and includes the sitemap.
          When OFF: bots are told to stay out (use only during construction).
        </div>
      </Field>
    </div>
  );
}

function BrandEditor({ value, onChange }: { value: SiteContent["brand"]; onChange: (v: SiteContent["brand"]) => void }) {
  const set = (k: keyof SiteContent["brand"], v: string) => onChange({ ...value, [k]: v });
  return (
    <div className="space-y-5">
      <Field label="Brand Name"><TextInput value={value.name} onChange={(v) => set("name", v)} /></Field>
      <Field label="Tagline"><TextInput value={value.tagline} onChange={(v) => set("tagline", v)} /></Field>
      <Field label="RERA Text"><TextInput value={value.rera} onChange={(v) => set("rera", v)} /></Field>
    </div>
  );
}

function ContactEditor({ value, onChange }: { value: SiteContent["contact"]; onChange: (v: SiteContent["contact"]) => void }) {
  const set = (k: keyof SiteContent["contact"], v: string) => onChange({ ...value, [k]: v });
  return (
    <div className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Phone"><TextInput value={value.phone} onChange={(v) => set("phone", v)} placeholder="+91 98000 00000" /></Field>
        <Field label="WhatsApp Number" hint="Digits only, with country code (e.g. 919800000000)">
          <TextInput value={value.whatsapp} onChange={(v) => set("whatsapp", v)} placeholder="919800000000" />
        </Field>
      </div>
      <Field label="Email"><TextInput value={value.email} onChange={(v) => set("email", v)} type="email" /></Field>
      <Field label="Address"><TextArea value={value.address} onChange={(v) => set("address", v)} rows={2} /></Field>
      <Field label="Google Map Embed URL" hint="Get from Google Maps → Share → Embed a map → copy the src URL">
        <TextArea value={value.mapEmbed} onChange={(v) => set("mapEmbed", v)} rows={3} />
      </Field>
    </div>
  );
}

function HeroEditor({ value, onChange }: { value: SiteContent["hero"]; onChange: (v: SiteContent["hero"]) => void }) {
  const set = <K extends keyof SiteContent["hero"]>(k: K, v: SiteContent["hero"][K]) => onChange({ ...value, [k]: v });
  return (
    <div className="space-y-5">
      <Field label="Title"><TextInput value={value.title} onChange={(v) => set("title", v)} /></Field>
      <Field label="Subtitle"><TextArea value={value.subtitle} onChange={(v) => set("subtitle", v)} rows={3} /></Field>
      <ImageField label="Hero Background Image" value={value.image as string} onChange={(v) => set("image", v as never)} folder="hero" />
      <ImageField label="Hero Video URL (optional)" value={value.videoUrl ?? ""} onChange={(v) => set("videoUrl", v as never)} folder="hero" accept="video/*" hint="Upload a WebM for the primary hero film or an MP4 for fallback playback. Leave empty to use the default CDN film." />
    </div>
  );
}

function AboutEditor({ value, onChange }: { value: SiteContent["about"]; onChange: (v: SiteContent["about"]) => void }) {
  const set = <K extends keyof SiteContent["about"]>(k: K, v: SiteContent["about"][K]) => onChange({ ...value, [k]: v });
  const stats: Array<{ label: string; value: string }> = Array.isArray(value?.stats) ? (value.stats as Array<{ label: string; value: string }>) : [];
  const setStat = (i: number, k: "label" | "value", v: string) => {
    const next = stats.map((s, idx) => idx === i ? { ...s, [k]: v } : s);
    set("stats", next as never);
  };
  return (
    <div className="space-y-5">
      <Field label="Eyebrow"><TextInput value={value?.eyebrow ?? ""} onChange={(v) => set("eyebrow", v)} /></Field>
      <Field label="Title"><TextInput value={value?.title ?? ""} onChange={(v) => set("title", v)} /></Field>
      <Field label="Body"><TextArea value={value?.body ?? ""} onChange={(v) => set("body", v)} rows={5} /></Field>
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70">Stats</div>
          <ListControls addLabel="Add Stat" onAdd={() => set("stats", [...stats, { label: "", value: "" }] as never)} />
        </div>
        <div className="space-y-3">
          {stats.map((s, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-end p-3 border border-border/50">
              <Field label="Label"><TextInput value={s.label} onChange={(v) => setStat(i, "label", v)} /></Field>
              <Field label="Value"><TextInput value={s.value} onChange={(v) => setStat(i, "value", v)} /></Field>
              <button type="button" onClick={() => set("stats", stats.filter((_, idx) => idx !== i) as never)}
                className="px-2.5 py-2 border border-border text-destructive hover:border-destructive">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HighlightsEditor({ value, onChange }: { value: SiteContent["highlights"]; onChange: (v: SiteContent["highlights"]) => void }) {
  const items: Array<{ title: string; desc: string }> = Array.isArray(value) ? (value as Array<{ title: string; desc: string }>) : [];
  const set = (i: number, k: "title" | "desc", v: string) => onChange(items.map((it, idx) => idx === i ? { ...it, [k]: v } : it) as never);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-muted-foreground">{items.length} highlights</p>
        <ListControls addLabel="Add Highlight" onAdd={() => onChange([...items, { title: "", desc: "" }] as never)} />
      </div>
      {items.map((it, i) => (
        <div key={i} className="p-4 border border-border/50 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[11px] uppercase tracking-[0.2em] text-gold">#{i + 1}</span>
            <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i) as never)} className="text-destructive hover:text-destructive/70"><Trash2 size={13} /></button>
          </div>
          <Field label="Title"><TextInput value={it.title} onChange={(v) => set(i, "title", v)} /></Field>
          <Field label="Description"><TextArea value={it.desc} onChange={(v) => set(i, "desc", v)} rows={2} /></Field>
        </div>
      ))}
    </div>
  );
}

function EoiEditor({ value, onChange }: { value: SiteContent["eoi"]; onChange: (v: SiteContent["eoi"]) => void }) {
  const set = <K extends keyof SiteContent["eoi"],>(k: K, v: SiteContent["eoi"][K]) => onChange({ ...value, [k]: v });
  const benefits: Array<{ title: string; desc: string }> = Array.isArray(value?.benefits) ? value.benefits : [];
  const steps: Array<{ step: string; title: string; desc: string }> = Array.isArray(value?.steps) ? value.steps : [];
  return (
    <div className="space-y-5">
      <div className="p-3 border border-gold/30 bg-gold/5 text-[12px] text-ivory/85">
        Controls the website price enquiry messaging and optional campaign popup content.
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Eyebrow"><TextInput value={value.eyebrow} onChange={(v) => set("eyebrow", v)} /></Field>
        <Field label="Amount Label" hint="Display string e.g. ₹ 5,00,000"><TextInput value={value.amountLabel} onChange={(v) => set("amountLabel", v)} /></Field>
      </div>
      <Field label="Section Title"><TextInput value={value.title} onChange={(v) => set("title", v)} /></Field>
      <Field label="Subtitle"><TextArea value={value.subtitle} onChange={(v) => set("subtitle", v)} rows={3} /></Field>
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Amount (in rupees)" hint="Used for payment"><TextInput type="number" value={String(value.amount)} onChange={(v) => set("amount", Number(v) || 0)} /></Field>
        <Field label="Refund Note"><TextInput value={value.refundNote} onChange={(v) => set("refundNote", v)} /></Field>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Primary CTA"><TextInput value={value.ctaPrimary} onChange={(v) => set("ctaPrimary", v)} /></Field>
        <Field label="Secondary CTA (video)"><TextInput value={value.ctaSecondary} onChange={(v) => set("ctaSecondary", v)} /></Field>
      </div>
      <div className="pt-4 border-t border-border">
        <div className="text-[11px] uppercase tracking-[0.2em] text-gold mb-3">Project Video Card</div>
        <Field label="Enable Project Video Card">
          <label className="flex items-center gap-2 mt-1.5"><input type="checkbox" checked={value.videoEnabled ?? true} onChange={(e) => set("videoEnabled", e.target.checked)} className="w-4 h-4 accent-gold" /><span className="text-sm text-ivory/85">Show the video card & play button</span></label>
        </Field>
        <Field label="YouTube Video URL" hint="Paste full YouTube URL (e.g. https://youtube.com/watch?v=XXXX). Leave empty to hide.">
          <TextInput value={value.videoUrl} onChange={(v) => set("videoUrl", v)} placeholder="https://www.youtube.com/watch?v=..." />
        </Field>
        <div className="grid md:grid-cols-2 gap-5 mt-3">
          <Field label="Eyebrow Tag"><TextInput value={value.videoEyebrow ?? ""} onChange={(v) => set("videoEyebrow", v)} placeholder="Watch & Understand" /></Field>
          <Field label="Heading"><TextInput value={value.videoHeading ?? ""} onChange={(v) => set("videoHeading", v)} placeholder="Discover The Universe by Venus" /></Field>
        </div>
        <Field label="Description"><TextArea value={value.videoDescription ?? ""} onChange={(v) => set("videoDescription", v)} rows={3} placeholder="Short description shown above the video..." /></Field>
        <div className="grid md:grid-cols-2 gap-5 mt-3">
          <Field label="Play Button CTA Text"><TextInput value={value.videoCtaText ?? ""} onChange={(v) => set("videoCtaText", v)} placeholder="▶ Play Project Film" /></Field>
          <Field label="Modal / Tooltip Title"><TextInput value={value.videoTitle} onChange={(v) => set("videoTitle", v)} /></Field>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        <Field label="Spots Total"><TextInput type="number" value={String(value.spotsTotal)} onChange={(v) => set("spotsTotal", Number(v) || 0)} /></Field>
        <Field label="Spots Left"><TextInput type="number" value={String(value.spotsLeft)} onChange={(v) => set("spotsLeft", Number(v) || 0)} /></Field>
        <Field label="Refundable">
          <label className="flex items-center gap-2 mt-1.5"><input type="checkbox" checked={value.refundable} onChange={(e) => set("refundable", e.target.checked)} className="w-4 h-4 accent-gold" /><span className="text-sm text-ivory/85">Show refundable badge</span></label>
        </Field>
      </div>
      <Field label="Urgency Text"><TextInput value={value.urgencyText} onChange={(v) => set("urgencyText", v)} /></Field>

      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70">Benefits</div>
          <ListControls addLabel="Add Benefit" onAdd={() => set("benefits", [...benefits, { title: "", desc: "" }])} />
        </div>
        <div className="space-y-2">
          {benefits.map((b, i) => (
            <div key={i} className="grid grid-cols-[1fr_2fr_auto] gap-2 items-end p-3 border border-border/50">
              <Field label="Title"><TextInput value={b.title} onChange={(v) => set("benefits", benefits.map((x, idx) => idx === i ? { ...x, title: v } : x))} /></Field>
              <Field label="Description"><TextInput value={b.desc} onChange={(v) => set("benefits", benefits.map((x, idx) => idx === i ? { ...x, desc: v } : x))} /></Field>
              <button type="button" onClick={() => set("benefits", benefits.filter((_, idx) => idx !== i))} className="px-2.5 py-2 border border-border text-destructive hover:border-destructive"><Trash2 size={13} /></button>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70">3 Steps</div>
          <ListControls addLabel="Add Step" onAdd={() => set("steps", [...steps, { step: "", title: "", desc: "" }])} />
        </div>
        <div className="space-y-2">
          {steps.map((s, i) => (
            <div key={i} className="grid grid-cols-[80px_1fr_2fr_auto] gap-2 items-end p-3 border border-border/50">
              <Field label="Step #"><TextInput value={s.step} onChange={(v) => set("steps", steps.map((x, idx) => idx === i ? { ...x, step: v } : x))} /></Field>
              <Field label="Title"><TextInput value={s.title} onChange={(v) => set("steps", steps.map((x, idx) => idx === i ? { ...x, title: v } : x))} /></Field>
              <Field label="Description"><TextInput value={s.desc} onChange={(v) => set("steps", steps.map((x, idx) => idx === i ? { ...x, desc: v } : x))} /></Field>
              <button type="button" onClick={() => set("steps", steps.filter((_, idx) => idx !== i))} className="px-2.5 py-2 border border-border text-destructive hover:border-destructive"><Trash2 size={13} /></button>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70 mb-3">Auto Popup (60% scroll + 30s)</div>
        <Field label="Enable Popup">
          <label className="flex items-center gap-2 mt-1.5"><input type="checkbox" checked={value.popupEnabled} onChange={(e) => set("popupEnabled", e.target.checked)} className="w-4 h-4 accent-gold" /><span className="text-sm text-ivory/85">Show price enquiry popup automatically</span></label>
        </Field>
        <Field label="Popup Title"><TextInput value={value.popupTitle} onChange={(v) => set("popupTitle", v)} /></Field>
        <Field label="Popup Subtitle"><TextArea value={value.popupSubtitle} onChange={(v) => set("popupSubtitle", v)} rows={2} /></Field>
      </div>
    </div>
  );
}

function MasterPlanEditor({ value, onChange }: { value: SiteContent["masterPlan"]; onChange: (v: SiteContent["masterPlan"]) => void }) {
  return (
    <div className="space-y-5">
      <ImageField label="Master Plan Image" value={value.image as string} onChange={(v) => onChange({ ...value, image: v as never })} folder="masterplan" />
      <Field label="Description"><TextArea value={value.description} onChange={(v) => onChange({ ...value, description: v })} rows={5} /></Field>
    </div>
  );
}

function ResidencesEditor({ value, onChange }: { value: SiteContent["residences"]; onChange: (v: SiteContent["residences"]) => void }) {
  type Item = { type: string; title: string; carpet: string; saleable: string; price: string; features: string[] };
  const items: Item[] = Array.isArray(value) ? (value as Item[]).map((it) => ({ ...it, features: Array.isArray(it?.features) ? it.features : [] })) : [];
  const setItem = (i: number, patch: Partial<Item>) => onChange(items.map((it, idx) => idx === i ? { ...it, ...patch } : it) as never);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-muted-foreground">{items.length} unit types</p>
        <ListControls addLabel="Add Unit Type" onAdd={() => onChange([...items, { type: "", title: "", carpet: "", saleable: "", price: "", features: [] }] as never)} />
      </div>
      {items.map((it, i) => (
        <div key={i} className="p-4 border border-border/50 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[11px] uppercase tracking-[0.2em] text-gold">Unit #{i + 1}</span>
            <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i) as never)} className="text-destructive"><Trash2 size={13} /></button>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <Field label="Type"><TextInput value={it.type} onChange={(v) => setItem(i, { type: v })} /></Field>
            <Field label="Title"><TextInput value={it.title} onChange={(v) => setItem(i, { title: v })} /></Field>
            <Field label="Carpet Area"><TextInput value={it.carpet} onChange={(v) => setItem(i, { carpet: v })} /></Field>
            <Field label="Saleable / Note"><TextInput value={it.saleable} onChange={(v) => setItem(i, { saleable: v })} /></Field>
            <Field label="Price"><TextInput value={it.price} onChange={(v) => setItem(i, { price: v })} /></Field>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70">Features</div>
              <button type="button" onClick={() => setItem(i, { features: [...it.features, ""] })}
                className="text-[10.5px] uppercase tracking-[0.2em] text-gold hover:text-gold/80"><Plus size={11} className="inline" /> Add</button>
            </div>
            <div className="space-y-2">
              {it.features.map((f, fi) => (
                <div key={fi} className="flex gap-2">
                  <TextInput value={f} onChange={(v) => setItem(i, { features: it.features.map((x, xi) => xi === fi ? v : x) })} />
                  <button type="button" onClick={() => setItem(i, { features: it.features.filter((_, xi) => xi !== fi) })}
                    className="px-2 border border-border text-destructive hover:border-destructive"><Trash2 size={12} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AmenitiesEditor({ value, onChange }: { value: SiteContent["amenities"]; onChange: (v: SiteContent["amenities"]) => void }) {
  const items: string[] = Array.isArray(value) ? (value as string[]) : [];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-muted-foreground">{items.length} amenities</p>
        <ListControls addLabel="Add Amenity" onAdd={() => onChange([...items, ""] as never)} />
      </div>
      <div className="grid md:grid-cols-2 gap-2">
        {items.map((it, i) => (
          <div key={i} className="flex gap-2">
            <TextInput value={it} onChange={(v) => onChange(items.map((x, idx) => idx === i ? v : x) as never)} />
            <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i) as never)} className="px-2 border border-border text-destructive hover:border-destructive"><Trash2 size={12} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function LocationEditor({ value, onChange }: { value: SiteContent["location"]; onChange: (v: SiteContent["location"]) => void }) {
  const set = <K extends keyof SiteContent["location"]>(k: K, v: SiteContent["location"][K]) => onChange({ ...value, [k]: v });
  const nearby: Array<{ name: string; time: string }> = Array.isArray(value?.nearby) ? (value.nearby as Array<{ name: string; time: string }>) : [];
  return (
    <div className="space-y-5">
      <Field label="Eyebrow"><TextInput value={value.eyebrow} onChange={(v) => set("eyebrow", v)} /></Field>
      <Field label="Title"><TextInput value={value.title} onChange={(v) => set("title", v)} /></Field>
      <Field label="Body"><TextArea value={value.body} onChange={(v) => set("body", v)} rows={4} /></Field>
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70">Nearby Places</div>
          <ListControls addLabel="Add Place" onAdd={() => set("nearby", [...nearby, { name: "", time: "" }] as never)} />
        </div>
        <div className="space-y-2">
          {nearby.map((n, i) => (
            <div key={i} className="grid grid-cols-[2fr_1fr_auto] gap-2">
              <TextInput value={n.name} onChange={(v) => set("nearby", nearby.map((x, idx) => idx === i ? { ...x, name: v } : x) as never)} placeholder="Place name" />
              <TextInput value={n.time} onChange={(v) => set("nearby", nearby.map((x, idx) => idx === i ? { ...x, time: v } : x) as never)} placeholder="e.g. 5 min" />
              <button type="button" onClick={() => set("nearby", nearby.filter((_, idx) => idx !== i) as never)} className="px-2 border border-border text-destructive hover:border-destructive"><Trash2 size={12} /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GalleryEditor({ value, onChange }: { value: SiteContent["gallery"]; onChange: (v: SiteContent["gallery"]) => void }) {
  type Item = { src: string; caption?: string; type?: string; poster?: string };
  const items: Item[] = Array.isArray(value) ? (value as Item[]) : [];
  const setItem = (i: number, patch: Partial<Item>) => onChange(items.map((it, idx) => idx === i ? { ...it, ...patch } : it) as never);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-muted-foreground">{items.length} items</p>
        <ListControls addLabel="Add Image/Video" onAdd={() => onChange([...items, { src: "", caption: "" }] as never)} />
      </div>
      {items.map((it, i) => (
        <div key={i} className="p-4 border border-border/50 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[11px] uppercase tracking-[0.2em] text-gold">#{i + 1} {it.type === "video" && "(video)"}</span>
            <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i) as never)} className="text-destructive"><Trash2 size={13} /></button>
          </div>
          <ImageField label="Media (image or video)" value={it.src} onChange={(v) => setItem(i, { src: v, type: /\.(mp4|webm|mov)(\?|$)/i.test(v) ? "video" : undefined })} folder="gallery" accept="image/*,video/*" />
          <Field label="Caption"><TextInput value={it.caption ?? ""} onChange={(v) => setItem(i, { caption: v })} /></Field>
          {(it.type === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(it.src)) && (
            <ImageField label="Video Poster Image" value={it.poster ?? ""} onChange={(v) => setItem(i, { poster: v })} folder="gallery" />
          )}
        </div>
      ))}
    </div>
  );
}

function BrochureEditor({ value, onChange }: { value: SiteContent["brochure"]; onChange: (v: SiteContent["brochure"]) => void }) {
  const set = (k: keyof SiteContent["brochure"], v: string) => onChange({ ...value, [k]: v });
  return (
    <div className="space-y-5">
      <Field label="Title"><TextInput value={value.title} onChange={(v) => set("title", v)} /></Field>
      <Field label="Subtitle"><TextArea value={value.subtitle} onChange={(v) => set("subtitle", v)} rows={2} /></Field>
      <ImageField label="Brochure PDF" value={value.url} onChange={(v) => set("url", v)} folder="brochure" accept="application/pdf" hint="Upload a PDF or paste an external URL" />
    </div>
  );
}

function TrustEditor({ value, onChange }: { value: SiteContent["trust"]; onChange: (v: SiteContent["trust"]) => void }) {
  const quotes: Array<{ quote: string; author: string }> = Array.isArray(value?.quotes) ? (value.quotes as Array<{ quote: string; author: string }>) : [];
  const awards: string[] = Array.isArray(value?.awards) ? (value.awards as string[]) : [];
  return (
    <div className="space-y-7">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70">Testimonials / Quotes</div>
          <ListControls addLabel="Add Quote" onAdd={() => onChange({ ...value, quotes: [...quotes, { quote: "", author: "" }] })} />
        </div>
        <div className="space-y-3">
          {quotes.map((q, i) => (
            <div key={i} className="p-3 border border-border/50 space-y-2">
              <div className="flex justify-between"><span className="text-[10.5px] uppercase tracking-[0.2em] text-gold">#{i + 1}</span>
                <button type="button" onClick={() => onChange({ ...value, quotes: quotes.filter((_, idx) => idx !== i) })} className="text-destructive"><Trash2 size={12} /></button>
              </div>
              <Field label="Quote"><TextArea value={q.quote} onChange={(v) => onChange({ ...value, quotes: quotes.map((x, idx) => idx === i ? { ...x, quote: v } : x) })} rows={3} /></Field>
              <Field label="Author"><TextInput value={q.author} onChange={(v) => onChange({ ...value, quotes: quotes.map((x, idx) => idx === i ? { ...x, author: v } : x) })} /></Field>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/70">Awards / Badges</div>
          <ListControls addLabel="Add Award" onAdd={() => onChange({ ...value, awards: [...awards, ""] })} />
        </div>
        <div className="grid md:grid-cols-2 gap-2">
          {awards.map((a, i) => (
            <div key={i} className="flex gap-2">
              <TextInput value={a} onChange={(v) => onChange({ ...value, awards: awards.map((x, idx) => idx === i ? v : x) })} />
              <button type="button" onClick={() => onChange({ ...value, awards: awards.filter((_, idx) => idx !== i) })} className="px-2 border border-border text-destructive hover:border-destructive"><Trash2 size={12} /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------- Leads Tab -------------------- */

function LeadsTab({ leads }: { leads: Record<string, unknown>[] }) {
  const csv = useMemo(() => {
    if (!leads.length) return "";
    const headers = ["created_at", "first_name", "last_name", "email", "phone", "requirement", "budget", "source"];
    const rows = leads.map((l) => headers.map((h) => `"${String(l[h] ?? "").replace(/"/g, '""')}"`).join(","));
    return [headers.join(","), ...rows].join("\n");
  }, [leads]);

  const downloadCsv = () => {
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `leads-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container-luxe py-8">
      <div className="bg-card luxe-border p-5 md:p-7">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <h2 className="font-display text-2xl text-ivory">Captured Leads</h2>
            <p className="text-[12px] text-muted-foreground mt-1">Most recent first · max 200 shown</p>
          </div>
          {leads.length > 0 && (
            <button onClick={downloadCsv}
              className="px-4 py-2 text-[11px] uppercase tracking-[0.22em] border border-gold text-gold hover:bg-gold hover:text-charcoal-deep transition">
              Export CSV
            </button>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="text-left text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground border-b border-border">
                <th className="py-3 pr-3">When</th>
                <th className="py-3 pr-3">Name</th>
                <th className="py-3 pr-3">Contact</th>
                <th className="py-3 pr-3">Requirement</th>
                <th className="py-3 pr-3">Budget</th>
                <th className="py-3 pr-3">Source</th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 && (
                <tr><td colSpan={6} className="py-8 text-center text-muted-foreground">No leads yet.</td></tr>
              )}
              {leads.map((l) => (
                <tr key={String(l.id)} className="border-b border-border/50 text-ivory/85">
                  <td className="py-3 pr-3 whitespace-nowrap">{new Date(String(l.created_at)).toLocaleString()}</td>
                  <td className="py-3 pr-3">{String(l.first_name)} {String(l.last_name)}</td>
                  <td className="py-3 pr-3">
                    <div>{String(l.email)}</div>
                    <div className="text-muted-foreground text-[12px]">{String(l.phone)}</div>
                  </td>
                  <td className="py-3 pr-3">{String(l.requirement)}</td>
                  <td className="py-3 pr-3">{String(l.budget)}</td>
                  <td className="py-3 pr-3 text-muted-foreground">{String(l.source ?? "")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* -------------------- SEO Tab -------------------- */

function SeoTab() {
  const [data, setData] = useState<SeoDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [drawerDomain, setDrawerDomain] = useState<string | null>(null);

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const res = await getSeoDashboard();
      setData(res);
      if (res.error) setError(res.error);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const posBadge = (p: number | null) => {
    if (p == null) return <span className="text-muted-foreground text-[12px]">Not ranking</span>;
    const color = p <= 3 ? "text-green-400" : p <= 10 ? "text-gold" : p <= 20 ? "text-orange-400" : "text-destructive";
    return <span className={`font-display text-2xl ${color}`}>#{p}</span>;
  };

  const maxTraffic = Math.max(1, ...(data?.trend ?? []).map((t) => t.traffic));

  return (
    <div className="container-luxe py-8 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display text-2xl text-ivory flex items-center gap-2">
            <TrendingUp size={20} className="text-gold" /> SEO Dashboard
          </h2>
          <p className="text-[12px] text-muted-foreground mt-1">
            Live from Semrush · venusuniverse.in · India (in) database
            {data?.fetchedAt && ` · updated ${new Date(data.fetchedAt).toLocaleTimeString()}`}
          </p>
        </div>
        <button
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.22em] border border-gold text-gold hover:bg-gold hover:text-charcoal-deep transition disabled:opacity-50"
        >
          {loading ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />} Refresh
        </button>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive/30 text-destructive text-[13px] p-4">
          {error}
        </div>
      )}

      {loading && !data ? (
        <div className="py-20 text-center text-muted-foreground"><Loader2 className="inline animate-spin" /> Loading Semrush data…</div>
      ) : (
        <>
          {/* Keyword positions */}
          <div className="bg-card luxe-border p-5 md:p-7">
            <h3 className="font-display text-lg text-ivory mb-4">Target Keyword Positions</h3>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {data?.keywords.map((k) => (
                <div key={k.phrase} className="border border-border p-4 bg-charcoal-deep/40">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground truncate">{k.phrase}</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    {posBadge(k.position)}
                    <div className="text-right text-[11px] text-muted-foreground">
                      {k.volume != null ? <>{k.volume.toLocaleString()}/mo</> : "—"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Competitors */}
          <div className="bg-card luxe-border p-5 md:p-7">
            <h3 className="font-display text-lg text-ivory mb-4">Top Organic Competitors</h3>
            {data?.competitors.length === 0 ? (
              <div className="text-[12px] text-muted-foreground">No competitor data returned.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[560px]">
                  <thead>
                    <tr className="text-left text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground border-b border-border">
                      <th className="py-3 pr-3">Domain</th>
                      <th className="py-3 pr-3 text-right">Shared keywords</th>
                      <th className="py-3 pr-3 text-right">Total keywords</th>
                      <th className="py-3 pr-3 text-right">Competition</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data?.competitors.map((c) => (
                      <tr
                        key={c.domain}
                        onClick={() => setDrawerDomain(c.domain)}
                        className="border-b border-border/50 text-ivory/85 cursor-pointer hover:bg-charcoal-deep/40 transition"
                      >
                        <td className="py-3 pr-3">
                          <span className="text-ivory hover:text-gold">{c.domain}</span>
                          <span className="ml-2 text-[10px] uppercase tracking-[0.22em] text-gold/70">View shared →</span>
                        </td>
                        <td className="py-3 pr-3 text-right">{c.commonKeywords.toLocaleString()}</td>
                        <td className="py-3 pr-3 text-right">{c.totalKeywords.toLocaleString()}</td>
                        <td className="py-3 pr-3 text-right">{(c.competitionLevel * 100).toFixed(0)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Trend */}
          <div className="bg-card luxe-border p-5 md:p-7">
            <h3 className="font-display text-lg text-ivory mb-4">Monthly Trend — Keywords &amp; Traffic</h3>
            {data?.trend.length === 0 ? (
              <div className="text-[12px] text-muted-foreground">No historical data available.</div>
            ) : (
              <div className="space-y-2">
                {data?.trend.map((t) => (
                  <div key={t.date} className="flex items-center gap-3 text-[12px]">
                    <div className="w-20 text-muted-foreground">{t.date}</div>
                    <div className="flex-1 h-6 bg-charcoal-deep/60 relative overflow-hidden">
                      <div
                        className="h-full bg-gradient-gold"
                        style={{ width: `${(t.traffic / maxTraffic) * 100}%` }}
                      />
                    </div>
                    <div className="w-28 text-right text-ivory/85">
                      {t.traffic.toLocaleString()} <span className="text-muted-foreground">visits</span>
                    </div>
                    <div className="w-24 text-right text-ivory/70">
                      {t.keywords.toLocaleString()} <span className="text-muted-foreground">kw</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <AutoSeoAgentPanel />

      {drawerDomain && (
        <CompetitorDrawer domain={drawerDomain} onClose={() => setDrawerDomain(null)} />
      )}
    </div>
  );
}

function AutoSeoAgentPanel() {
  const { content } = useSiteContent();
  const [sug, setSug] = useState<AutoSeoSuggestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const [applying, setApplying] = useState<string | null>(null);

  const generate = async () => {
    setLoading(true); setError(null); setApplied({});
    try {
      const res = await runAutoSeoAgent({
        data: {
          currentSeo: { title: content.seo.title, description: content.seo.description },
          currentHero: { title: content.hero.title, subtitle: content.hero.subtitle },
          currentHighlights: content.highlights.map((h) => ({ title: h.title, desc: h.desc })),
        },
      });
      setSug(res);
      if (res.error) setError(res.error);
    } catch (e) { setError((e as Error).message); }
    finally { setLoading(false); }
  };

  const apply = async (key: "seo" | "hero" | "highlights", value: unknown) => {
    setApplying(key);
    try {
      if (key === "seo") await saveSiteContentKey("seo", { ...content.seo, ...(value as object) });
      else if (key === "hero") await saveSiteContentKey("hero", { ...content.hero, ...(value as object) });
      else await saveSiteContentKey("highlights", value);
      setApplied((p) => ({ ...p, [key]: true }));
    } catch (e) { setError((e as Error).message); }
    finally { setApplying(null); }
  };

  const Diff = ({ label, before, after }: { label: string; before: string; after: string }) => (
    <div className="space-y-1">
      <div className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">{label}</div>
      <div className="text-[12px] text-muted-foreground line-through opacity-70">{before}</div>
      <div className="text-[13px] text-ivory">{after}</div>
    </div>
  );

  return (
    <div className="bg-card luxe-border p-5 md:p-7 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h3 className="font-display text-lg text-ivory flex items-center gap-2">
            <Sparkles size={18} className="text-gold" /> Auto-SEO Agent
          </h3>
          <p className="text-[12px] text-muted-foreground mt-1">
            Generates title, hero, highlight and internal-link rewrites from live Semrush data.
          </p>
        </div>
        <button
          onClick={generate}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.22em] bg-gold text-charcoal-deep hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
          {sug ? "Regenerate" : "Generate suggestions"}
        </button>
      </div>

      {error && <div className="bg-destructive/10 border border-destructive/30 text-destructive text-[12px] p-3">{error}</div>}

      {sug && (
        <div className="space-y-6">
          {sug.rationale && (
            <div className="text-[12px] text-ivory/80 bg-charcoal-deep/40 border border-border p-3">
              <span className="text-gold uppercase tracking-[0.22em] text-[10px] mr-2">Agent rationale</span>
              {sug.rationale}
            </div>
          )}

          {/* SEO */}
          <div className="border border-border p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold">SEO Meta</span>
              <button
                onClick={() => apply("seo", sug.seo)}
                disabled={applying === "seo" || applied.seo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.22em] border border-gold text-gold hover:bg-gold hover:text-charcoal-deep transition disabled:opacity-50"
              >
                {applied.seo ? <><Check size={12} /> Applied</> : applying === "seo" ? <Loader2 size={12} className="animate-spin" /> : "Apply"}
              </button>
            </div>
            <Diff label={`Title (${sug.seo.title.length} chars)`} before={content.seo.title} after={sug.seo.title} />
            <Diff label={`Description (${sug.seo.description.length} chars)`} before={content.seo.description} after={sug.seo.description} />
          </div>

          {/* Hero */}
          <div className="border border-border p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold">Hero (H1)</span>
              <button
                onClick={() => apply("hero", sug.hero)}
                disabled={applying === "hero" || applied.hero}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.22em] border border-gold text-gold hover:bg-gold hover:text-charcoal-deep transition disabled:opacity-50"
              >
                {applied.hero ? <><Check size={12} /> Applied</> : applying === "hero" ? <Loader2 size={12} className="animate-spin" /> : "Apply"}
              </button>
            </div>
            <Diff label="Title" before={content.hero.title} after={sug.hero.title} />
            <Diff label="Subtitle" before={content.hero.subtitle} after={sug.hero.subtitle} />
          </div>

          {/* Highlights */}
          <div className="border border-border p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold">Highlights (H2s)</span>
              <button
                onClick={() => apply("highlights", sug.highlights)}
                disabled={applying === "highlights" || applied.highlights}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.22em] border border-gold text-gold hover:bg-gold hover:text-charcoal-deep transition disabled:opacity-50"
              >
                {applied.highlights ? <><Check size={12} /> Applied</> : applying === "highlights" ? <Loader2 size={12} className="animate-spin" /> : "Apply all"}
              </button>
            </div>
            <div className="grid gap-2 md:grid-cols-2">
              {sug.highlights.map((h, i) => (
                <div key={i} className="border border-border/50 p-3 bg-charcoal-deep/30">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground line-through opacity-70">
                    {content.highlights[i]?.title ?? "—"}
                  </div>
                  <div className="text-[13px] text-ivory mt-0.5">{h.title}</div>
                  <div className="text-[11.5px] text-ivory/75 mt-1">{h.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Internal links */}
          {sug.internalLinks.length > 0 && (
            <div className="border border-border p-4 space-y-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold">Suggested Internal Links</span>
              <p className="text-[11px] text-muted-foreground">Copy these into the relevant sections via Content tab.</p>
              <ul className="mt-2 space-y-2">
                {sug.internalLinks.map((l, i) => (
                  <li key={i} className="text-[12.5px] text-ivory/85 border-l-2 border-gold/50 pl-3">
                    <span className="text-gold">→ {l.anchor}</span>{" "}
                    <span className="text-muted-foreground">→ {l.targetPath}</span>
                    <div className="text-[11px] text-ivory/60 mt-0.5">Placement: {l.placementHint}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="text-[10.5px] text-muted-foreground">
            Generated {new Date(sug.generatedAt).toLocaleString()} · Positions checked: {sug.insights.positions.length} · Related: {sug.insights.related.length} · Questions: {sug.insights.questions.length}
          </div>
        </div>
      )}
    </div>
  );
}


function CompetitorDrawer({ domain, onClose }: { domain: string; onClose: () => void }) {
  const [detail, setDetail] = useState<CompetitorDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "quick-win" | "close-gap" | "defend">("all");

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true); setError(null);
      try {
        const res = await getCompetitorDetail({ data: { domain } });
        if (!active) return;
        setDetail(res);
        if (res.error) setError(res.error);
      } catch (e) {
        if (active) setError((e as Error).message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [domain]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  const shared = detail?.shared ?? [];
  const filtered = filter === "all" ? shared : shared.filter((s) => s.opportunity === filter);
  const counts = {
    "quick-win": shared.filter((s) => s.opportunity === "quick-win").length,
    "close-gap": shared.filter((s) => s.opportunity === "close-gap").length,
    defend: shared.filter((s) => s.opportunity === "defend").length,
  };
  const maxTraffic = Math.max(1, ...(detail?.trend ?? []).map((t) => t.traffic));
  const first = detail?.trend[0]?.traffic ?? 0;
  const last = detail?.trend[detail.trend.length - 1]?.traffic ?? 0;
  const trendDelta = first > 0 ? Math.round(((last - first) / first) * 100) : 0;

  const oppBadge = (o: string) => {
    const map: Record<string, string> = {
      "quick-win": "bg-green-500/15 text-green-400 border-green-500/30",
      "close-gap": "bg-orange-500/15 text-orange-400 border-orange-500/30",
      defend: "bg-gold/15 text-gold border-gold/30",
      watch: "bg-muted/20 text-muted-foreground border-border",
    };
    return <span className={`px-1.5 py-0.5 text-[9.5px] uppercase tracking-[0.18em] border ${map[o]}`}>{o.replace("-", " ")}</span>;
  };

  const posCell = (p: number | null) => {
    if (p == null) return <span className="text-muted-foreground">—</span>;
    const color = p <= 3 ? "text-green-400" : p <= 10 ? "text-gold" : p <= 20 ? "text-orange-400" : "text-destructive";
    return <span className={color}>#{p}</span>;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-label={`${domain} details`}>
      <button className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className="relative w-full max-w-2xl h-full bg-background border-l border-border overflow-y-auto animate-in slide-in-from-right duration-200">
        <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border px-6 py-4 flex items-start justify-between gap-3">
          <div>
            <div className="text-[10.5px] uppercase tracking-[0.22em] text-gold">Competitor</div>
            <h2 className="font-display text-xl text-ivory mt-1 flex items-center gap-2">
              {domain}
              <a href={`https://${domain}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-gold">
                <ExternalLink size={14} />
              </a>
            </h2>
            {detail && (
              <p className="text-[11px] text-muted-foreground mt-1">
                {detail.totals.sharedCount} shared keyword{detail.totals.sharedCount === 1 ? "" : "s"} · {detail.totals.theirTotal} total ranking
              </p>
            )}
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-ivory p-1" aria-label="Close drawer">
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-6">
          {loading && <div className="text-center py-10 text-muted-foreground"><Loader2 className="inline animate-spin mr-2" /> Loading shared keywords…</div>}
          {error && <div className="bg-destructive/10 border border-destructive/30 text-destructive text-[12px] p-3">{error}</div>}

          {detail && !loading && (
            <>
              {/* Opportunity summary */}
              <div className="grid grid-cols-3 gap-2">
                <div className="border border-green-500/30 bg-green-500/5 p-3">
                  <div className="text-[9.5px] uppercase tracking-[0.18em] text-green-400">Quick wins</div>
                  <div className="font-display text-2xl text-ivory mt-1">{counts["quick-win"]}</div>
                </div>
                <div className="border border-orange-500/30 bg-orange-500/5 p-3">
                  <div className="text-[9.5px] uppercase tracking-[0.18em] text-orange-400">Close gap</div>
                  <div className="font-display text-2xl text-ivory mt-1">{counts["close-gap"]}</div>
                </div>
                <div className="border border-gold/30 bg-gold/5 p-3">
                  <div className="text-[9.5px] uppercase tracking-[0.18em] text-gold">Defend</div>
                  <div className="font-display text-2xl text-ivory mt-1">{counts.defend}</div>
                </div>
              </div>

              {/* Their trend */}
              {detail.trend.length > 0 && (
                <div className="border border-border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-gold">Their traffic trend</span>
                    <span className={`text-[12px] ${trendDelta >= 0 ? "text-green-400" : "text-destructive"}`}>
                      {trendDelta >= 0 ? "▲" : "▼"} {Math.abs(trendDelta)}% over {detail.trend.length} mo
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {detail.trend.map((t) => (
                      <div key={t.date} className="flex items-center gap-2 text-[11px]">
                        <div className="w-16 text-muted-foreground">{t.date}</div>
                        <div className="flex-1 h-4 bg-charcoal-deep/60 relative overflow-hidden">
                          <div className="h-full bg-gradient-gold" style={{ width: `${(t.traffic / maxTraffic) * 100}%` }} />
                        </div>
                        <div className="w-20 text-right text-ivory/85">{t.traffic.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Shared keywords */}
              <div>
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-gold">Shared keywords</span>
                  <div className="flex gap-1 flex-wrap">
                    {(["all", "quick-win", "close-gap", "defend"] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] border transition ${
                          filter === f ? "border-gold text-gold bg-gold/10" : "border-border text-muted-foreground hover:text-ivory"
                        }`}
                      >
                        {f.replace("-", " ")}
                      </button>
                    ))}
                  </div>
                </div>

                {filtered.length === 0 ? (
                  <div className="text-[12px] text-muted-foreground py-6 text-center border border-border">
                    No keywords in this bucket.
                  </div>
                ) : (
                  <div className="border border-border">
                    <table className="w-full text-[12px]">
                      <thead>
                        <tr className="text-left text-[9.5px] uppercase tracking-[0.22em] text-muted-foreground border-b border-border bg-charcoal-deep/40">
                          <th className="py-2 px-3">Keyword</th>
                          <th className="py-2 px-2 text-right">You</th>
                          <th className="py-2 px-2 text-right">Them</th>
                          <th className="py-2 px-2 text-right">Vol</th>
                          <th className="py-2 px-2 text-right">KD</th>
                          <th className="py-2 px-3"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.slice(0, 60).map((k) => (
                          <tr key={k.phrase} className="border-b border-border/40 text-ivory/85">
                            <td className="py-2 px-3">
                              <div className="text-ivory">{k.phrase}</div>
                              <div className="mt-1">{oppBadge(k.opportunity)}</div>
                            </td>
                            <td className="py-2 px-2 text-right">{posCell(k.ourPosition)}</td>
                            <td className="py-2 px-2 text-right">{posCell(k.theirPosition)}</td>
                            <td className="py-2 px-2 text-right text-ivory/80">{k.volume.toLocaleString()}</td>
                            <td className="py-2 px-2 text-right text-muted-foreground">{k.difficulty ?? "—"}</td>
                            <td className="py-2 px-3 text-right">
                              {k.url && (
                                <a href={k.url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-gold inline-flex">
                                  <ExternalLink size={12} />
                                </a>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filtered.length > 60 && (
                      <div className="text-[10.5px] text-muted-foreground text-center py-2 border-t border-border">
                        Showing top 60 of {filtered.length}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="text-[10px] text-muted-foreground text-center pt-2">
                Semrush · {new Date(detail.fetchedAt).toLocaleString()}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
