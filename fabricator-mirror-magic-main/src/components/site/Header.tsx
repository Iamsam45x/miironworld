import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Header({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className={
        transparent
          ? "absolute inset-x-0 top-0 z-30"
          : "sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-accent text-accent-foreground font-black">M</div>
          <span className={`text-base font-bold tracking-wider lg:text-lg ${transparent ? "text-white" : "text-foreground"}`}>
            MI<span className="text-accent"> IRON WORLD</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className={`text-sm font-medium uppercase tracking-wide transition hover:text-accent ${transparent ? "text-white/90" : "text-foreground/80"}`}
              activeProps={{ className: "text-accent" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className={`hidden items-center gap-2 rounded-sm px-3 py-2 text-sm font-semibold md:inline-flex ${transparent ? "text-white hover:text-accent" : "text-foreground hover:text-accent"}`}
          >
            <Phone className="h-4 w-4" /> {SITE.phone}
          </a>
          <Link
            to="/contact"
            className="hidden rounded-sm bg-accent px-4 py-2 text-sm font-semibold uppercase tracking-wide text-accent-foreground transition hover:brightness-110 lg:inline-block"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-sm lg:hidden ${transparent ? "text-white" : "text-foreground"}`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium uppercase tracking-wide text-foreground/80 hover:text-accent"
                activeProps={{ className: "text-accent" }}
                activeOptions={{ exact: true }}
              >
                {l.label}
              </Link>
            ))}
            <a href={SITE.phoneHref} className="mt-2 inline-flex items-center gap-2 py-2.5 text-sm font-semibold text-foreground">
              <Phone className="h-4 w-4" /> {SITE.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}