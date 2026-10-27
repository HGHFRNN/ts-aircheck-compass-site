// Temporary wordmark. To use the supplied logo, drop the image in src/assets
// and render <img src={logo} alt="tellyscope" className="h-8 w-auto" /> here.
export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2" aria-label="tellyscope">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <rect x="2" y="8" width="22" height="18" rx="4" className="fill-navy" />
        <path d="M11 13.5v7l6-3.5z" className="fill-teal" />
        <path d="M26 9a6 6 0 0 1 0 8M28.5 6a10 10 0 0 1 0 14" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-teal" />
      </svg>
      <span className={`font-display text-xl font-semibold tracking-tight ${inverted ? "text-ink-foreground" : "text-navy"}`}>
        telly<span className="text-teal">scope</span>
      </span>
    </span>
  );
}
