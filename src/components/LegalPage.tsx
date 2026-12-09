import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-ink-border bg-ink">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" aria-label="Tellyscope home" className="rounded-md"><Logo inverted /></Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </header>
      <main>
        <div className="relative overflow-hidden bg-hero text-ink-foreground">
          <div className="pointer-events-none absolute inset-0 grid-lines" />
          <div className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
            <p className="font-mono text-xs uppercase tracking-widest text-teal">Tellyscope</p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{title}</h1>
            <p className="mt-5 text-sm text-ink-muted">Last updated: 8 December 2026</p>
          </div>
        </div>
        <article className="mx-auto max-w-3xl px-5 pb-24 pt-10 sm:pt-14">
          {children}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-11 first:mt-0">
      <h2 className="text-2xl font-semibold leading-tight text-foreground">{title}</h2>
      <div className="mt-4 space-y-4 leading-7 text-muted-foreground">{children}</div>
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-navy">{children}</ul>;
}

export function LegalTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border bg-card shadow-card">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm leading-6">
        <thead>
          <tr className="bg-secondary">
            {headers.map((header) => <th key={header} scope="col" className="px-5 py-3 font-semibold text-foreground">{header}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => index === 0
                ? <th key={cell} scope="row" className="px-5 py-4 align-top font-medium text-foreground">{cell}</th>
                : <td key={cell} className="px-5 py-4 align-top text-muted-foreground">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/")) {
    return <Link to={href} className="font-medium text-navy underline decoration-ring underline-offset-4 hover:text-foreground">{children}</Link>;
  }
  return <a href={href} className="font-medium text-navy underline decoration-ring underline-offset-4 hover:text-foreground">{children}</a>;
}
