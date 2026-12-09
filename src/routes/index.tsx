import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Radio, AudioWaveform, ListChecks, Megaphone, PhoneCall, Users, Clock, Hash,
  GitCompare, Film, AlertTriangle, ShieldCheck, Menu, X, ArrowRight, Check, Zap,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tellyscope — TV advert verification for the UK" },
      { name: "description", content: "Verify which TV advert creative actually aired, on which channel and when — using audio fingerprinting, frame matching and phone-number checks." },
      { property: "og:title", content: "Tellyscope — Know what aired, not just what was planned" },
      { property: "og:description", content: "Evidence-backed TV advertising verification: channel, time and exact creative version." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://tellyscope.co.uk/" },
      { property: "og:image", content: "https://tellyscope.co.uk/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://tellyscope.co.uk/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://tellyscope.co.uk/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Tellyscope Media Solutions Limited",
          alternateName: "Tellyscope",
          url: "https://tellyscope.co.uk/",
          logo: "https://tellyscope.co.uk/apple-touch-icon.png",
          description: "TV advert verification for the UK: which creative aired, on which channel and when, with evidence.",
        }),
      },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#how", label: "How it works" },
  { href: "#solutions", label: "Solutions" },
  { href: "#about", label: "About" },
];

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Strip />
        <How />
        <Solutions />
        <Features />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ink-border bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="rounded-md"><Logo inverted /></a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-ink-muted transition-colors hover:text-ink-foreground">{n.label}</a>
          ))}
          <a href="#contact" className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110">Talk to us</a>
        </nav>
        <button className="rounded-md p-2 text-ink-foreground md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-ink-border px-5 pb-5 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-ink-muted hover:text-ink-foreground">{n.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 block rounded-full bg-teal px-4 py-2.5 text-center text-sm font-semibold text-ink">Talk to us</a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero text-ink-foreground">
      <div className="pointer-events-none absolute inset-0 grid-lines" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-20 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:pt-28">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-border px-3 py-1 font-mono text-xs uppercase tracking-widest text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse-soft" /> TV advert verification
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            Know what aired.<br /><span className="text-teal">Not just what was planned.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ink-muted">
            Tellyscope verifies the exact TV advert that went out — the channel, the time and the creative version — so you can compare real broadcasts against your plan and catch the wrong edit before it costs you.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-ink shadow-glow transition hover:brightness-110">
              Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#how" className="inline-flex items-center rounded-full border border-ink-border px-6 py-3 font-semibold text-ink-foreground transition hover:bg-ink-card">How it works</a>
          </div>
        </div>
        <Mockup />
      </div>
    </section>
  );
}

const rows = [
  { ch: "ITV3", t: "19:42:10", ad: "Spring Sale 30s", v: "v2 · 0800 000 0001", ok: true, c: "High" },
  { ch: "Channel 5", t: "19:58:34", ad: "Spring Sale 60s", v: "v2 · 0800 000 0001", ok: true, c: "High" },
  { ch: "Channel 4", t: "20:14:02", ad: "Spring Sale 30s", v: "v1 · 0800 000 0002", ok: false, c: "Version mismatch" },
  { ch: "ITV3", t: "20:31:47", ad: "Brand Story 120s", v: "v3 · 0800 000 0003", ok: true, c: "High" },
];

function Mockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-3xl bg-teal/10 blur-3xl" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-ink-border bg-ink-card/90 shadow-glow" role="img" aria-label="Illustrative example of the Tellyscope verification interface with sample data">
        <div className="pointer-events-none absolute inset-0 scanlines" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-teal/10 to-transparent animate-scan" />
        <div className="flex items-center justify-between border-b border-ink-border px-5 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-teal animate-pulse-soft" /> Verified events
          </div>
          <span className="rounded border border-ink-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">Demo data</span>
        </div>
        <div className="hidden grid-cols-[1fr_auto] px-5 pt-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted sm:grid">
          <span>Channel · time · creative</span><span>Match</span>
        </div>
        <ul className="divide-y divide-ink-border">
          {rows.map((r, i) => (
            <li key={i} className="flex items-center gap-4 px-5 py-3.5">
              <div className={`relative h-11 w-16 shrink-0 overflow-hidden rounded-md ${r.ok ? "bg-teal-gradient" : "bg-warn"} opacity-80`}>
                <div className="absolute inset-0 scanlines" />
                <Film className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-ink" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-sm font-medium text-ink-foreground">
                  <span className="truncate">{r.ad}</span>
                </div>
                <div className="mt-0.5 flex flex-wrap gap-x-3 font-mono text-[11px] text-ink-muted">
                  <span>{r.ch}</span><span>{r.t}</span><span>{r.v}</span>
                </div>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] ${r.ok ? "bg-teal/15 text-teal" : "bg-warn/15 text-warn"}`}>
                {r.ok ? `✓ ${r.c}` : `! ${r.c}`}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3 border-t border-ink-border px-5 py-3 font-mono text-[11px] text-ink-muted">
          <AudioWaveform className="h-4 w-4 text-teal" /> Audio + frame evidence attached to each event
        </div>
      </div>
      <p className="mt-3 text-center font-mono text-[11px] text-ink-muted">Illustrative interface. Channels, times, numbers and product image are for illustration purposes only.</p>
    </div>
  );
}

function Strip() {
  const items = ["Broadcast verification", "Creative-level matching", "Evidence-backed reporting"];
  return (
    <section className="border-b bg-card">
      <ul className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-5 py-6 sm:flex-row sm:gap-12">
        {items.map((t) => (
          <li key={t} className="flex items-center gap-2 text-sm font-medium text-secondary-foreground">
            <Check className="h-4 w-4 text-teal" /> {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

function SectionHead({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-widest text-accent-foreground">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-lg text-muted-foreground">{body}</p>}
    </div>
  );
}

function How() {
  const steps = [
    { icon: Radio, t: "Monitor broadcasts", d: "Capture TV output on the channels relevant to your campaign." },
    { icon: AudioWaveform, t: "Match the exact creative", d: "Audio fingerprinting and video frame matching identify the advert — down to the version and on-screen phone number." },
    { icon: ListChecks, t: "Review verified events", d: "See what aired against what was planned, with exceptions flagged for follow-up." },
  ];
  return (
    <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionHead eyebrow="How it works" title="From broadcast to evidence in three steps" />
      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.t} className="relative rounded-2xl border bg-card p-7 shadow-card transition hover:-translate-y-0.5">
            <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
            <s.icon className="mt-4 h-7 w-7 text-navy" />
            <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
            <p className="mt-2 text-muted-foreground">{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Solutions() {
  const s = [
    { icon: Megaphone, t: "Advertisers", d: "Independent confirmation that the spots you paid for ran — with the right creative." },
    { icon: PhoneCall, t: "Performance & DRTV teams", d: "Tie response to the version and phone number that actually aired, not the one in the plan." },
    { icon: Users, t: "Agencies & media teams", d: "Reconcile planned versus actual spots and resolve discrepancies with evidence." },
  ];
  return (
    <section id="solutions" className="scroll-mt-20 bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Solutions" title="Built for the people accountable for TV spend" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {s.map((x) => (
            <article key={x.t} className="group rounded-2xl border bg-card p-7 transition hover:border-ring hover:shadow-card">
              <div className="inline-flex rounded-xl bg-accent p-3"><x.icon className="h-5 w-5 text-accent-foreground" /></div>
              <h3 className="mt-5 text-lg font-semibold">{x.t}</h3>
              <p className="mt-2 text-muted-foreground">{x.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const f = [
    { icon: Clock, t: "Channel & timestamp logging", d: "Every detected airing recorded with channel and time." },
    { icon: Hash, t: "Version & phone-number checks", d: "Confirm the correct edit and on-screen number were shown." },
    { icon: GitCompare, t: "Planned vs actual", d: "Compare broadcasts against your schedule, spot by spot." },
    { icon: Film, t: "Evidence clips & frames", d: "Supporting audio and frames for each verified event." },
    { icon: AlertTriangle, t: "Exceptions & gap reporting", d: "Mismatches, missing spots and monitoring gaps made visible." },
    { icon: Zap, t: "Real time broadcast monitoring", d: "Spots surface as they broadcast, so wrong creatives can be flagged the same day." },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead eyebrow="Features" title="Detail where it matters" body="Focused on one job: proving which advert aired, and surfacing what didn't go to plan." />
      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {f.map((x) => (
          <div key={x.t} className="bg-card p-7 transition-colors hover:bg-secondary">
            <x.icon className="h-5 w-5 text-navy" />
            <h3 className="mt-4 font-semibold">{x.t}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{x.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-ink-foreground">
      <div className="pointer-events-none absolute inset-0 grid-lines" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-teal">Why Tellyscope</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Independent, evidence-led TV verification</h2>
        </div>
        <div className="space-y-5 text-lg text-ink-muted">
          <p>Schedules say what should happen. Tellyscope is a UK startup building tools to show what did — backed by audio and visual evidence rather than assumptions.</p>
          <p>We're working with early partners to shape the product. If verifying TV delivery matters to your team, we'd like to hear what you need.</p>
          <p className="flex items-center gap-2 text-base text-ink-foreground"><ShieldCheck className="h-5 w-5 text-teal" /> Independent of broadcasters and media sellers.</p>
        </div>
      </div>
    </section>
  );
}

type Errors = Partial<Record<"name" | "email" | "company" | "message", string>>;

function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const errs: Errors = {};
    if (!v("name")) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errs.email = "Please enter a valid work email.";
    if (!v("company")) errs.company = "Please enter your company.";
    if (v("message").length < 10) errs.message = "Please add a short message (10+ characters).";
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      const subject = `Demo request from ${v("name")} (${v("company")})`;
      const body = `Name: ${v("name")}\nWork email: ${v("email")}\nCompany: ${v("company")}\n\n${v("message")}`;
      window.location.href = `mailto:stewart@tellyscope.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSent(true);
    }
  }

  const field = "mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-foreground transition focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40";

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <div className="grid gap-12 lg:grid-cols-2">
        <SectionHead eyebrow="Talk to us" title="Request a demo" body="Tell us about your campaigns and what you need to verify. Send us a message and we'll get back to you." />
        <div className="rounded-2xl border bg-card p-7 shadow-card">
          {sent ? (
            <div role="status" className="py-10 text-center">
              <Check className="mx-auto h-8 w-8 text-teal" />
              <p className="mt-4 font-medium">Thanks — your email app should now open with your message ready to send.</p>
              <p className="mt-1 text-muted-foreground">If it doesn't, email us at stewart@tellyscope.co.uk.</p>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="space-y-4">
              <p className="rounded-md bg-secondary px-3 py-2 text-xs text-muted-foreground">Submitting opens your email app with your message addressed to Tellyscope.</p>
              {([
                ["name", "Name", "text", "name"],
                ["email", "Work email", "email", "email"],
                ["company", "Company", "text", "organization"],
              ] as const).map(([k, l, t, ac]) => (
                <div key={k}>
                  <label htmlFor={k} className="text-sm font-medium">{l}</label>
                  <input id={k} name={k} type={t} autoComplete={ac} maxLength={120} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={field} />
                  {errors[k] && <p id={`${k}-err`} className="mt-1 text-xs text-destructive">{errors[k]}</p>}
                </div>
              ))}
              <div>
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea id="message" name="message" rows={4} maxLength={1000} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} className={field} />
                {errors.message && <p id="message-err" className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-125">
                Send message <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

