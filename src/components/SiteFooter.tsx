import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" aria-label="Tellyscope home" className="w-fit rounded-md">
            <Logo />
          </Link>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <Link to="/privacy" className="transition-colors hover:text-foreground">Privacy Policy</Link>
            <Link to="/terms" className="transition-colors hover:text-foreground">Terms</Link>
            <span>© {new Date().getFullYear()} Tellyscope Media Solutions Limited</span>
          </div>
        </div>
        <address className="mt-7 max-w-5xl text-xs not-italic leading-6 text-muted-foreground">
          Tellyscope Media Solutions Limited, registered in England and Wales under company number 17550742, registered office 20, 4th Floor Lilly House, Waldram Crescent, London, SE23 3LW, email <a href="mailto:stewart@tellyscope.co.uk" className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground">stewart@tellyscope.co.uk</a>, VAT number 21481 20685.
        </address>
      </div>
    </footer>
  );
}
