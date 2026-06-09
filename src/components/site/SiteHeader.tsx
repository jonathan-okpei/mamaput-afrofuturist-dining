import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/catering", label: "Catering" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-6",
          scrolled
            ? "glass rounded-full py-2 shadow-luxury"
            : "py-3",
        )}
        style={scrolled ? { boxShadow: "var(--shadow-luxury)" } : undefined}
      >
        <Link to="/" className="group flex items-center gap-2">
          <Logo />
          <span className="font-display text-xl font-semibold tracking-tight">
            Mama<span className="gold-text">Put</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-full px-4 py-2 text-sm text-foreground/80 transition hover:bg-white/5 hover:text-foreground"
              activeProps={{ className: "text-foreground bg-white/5" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/order"
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-foreground transition hover:border-gold/60 hover:text-gold"
          >
            Order
          </Link>
          <Link
            to="/reservations"
            className="relative overflow-hidden rounded-full px-5 py-2 text-sm font-semibold text-charcoal"
            style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
          >
            Reserve a Table
          </Link>
        </div>

        <button
          aria-label="Open menu"
          className="md:hidden rounded-full p-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mx-4 mt-2 rounded-2xl border border-white/10 bg-charcoal-2/95 p-4 backdrop-blur-xl">
          <nav className="flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-foreground/80 hover:bg-white/5"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <Link
                to="/order"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full border border-white/10 px-4 py-2 text-center text-sm"
              >
                Order
              </Link>
              <Link
                to="/reservations"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full px-4 py-2 text-center text-sm font-semibold text-charcoal"
                style={{ background: "var(--gradient-gold)" }}
              >
                Reserve
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <span
      className="relative grid h-9 w-9 place-items-center rounded-full"
      style={{ background: "var(--gradient-emerald)", boxShadow: "var(--shadow-glow)" }}
    >
      <span className="absolute inset-0 rounded-full animate-glow" style={{ background: "var(--gradient-gold)", opacity: 0.25 }} />
      <span className="relative font-display text-base font-bold text-ivory">M</span>
    </span>
  );
}
