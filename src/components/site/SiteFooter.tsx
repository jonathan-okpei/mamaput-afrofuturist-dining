import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Instagram, Facebook, Twitter, Youtube, Mail } from "lucide-react";
import { toast } from "sonner";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative mt-20 border-t border-white/5 bg-charcoal-2/40">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span
              className="grid h-10 w-10 place-items-center rounded-full font-display text-lg font-bold text-ivory"
              style={{ background: "var(--gradient-emerald)" }}
            >
              M
            </span>
            <span className="font-display text-2xl font-semibold">
              Mama<span className="gold-text">Put</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            A love letter to Nigerian cooking — reimagined for the modern table.
            Plates that travel from village kitchens to Victoria Island, served
            with quiet precision.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) return;
              toast.success("Welcome to the table.", {
                description: "We'll send first looks at new menus & events.",
              });
              setEmail("");
            }}
            className="mt-6 flex max-w-sm items-center gap-2 rounded-full border border-white/10 bg-charcoal/60 p-1.5 pl-4"
          >
            <Mail className="h-4 w-4 text-muted-foreground" />
            <input
              type="email"
              required
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="rounded-full px-4 py-2 text-xs font-semibold text-charcoal"
              style={{ background: "var(--gradient-gold)" }}
            >
              Subscribe
            </button>
          </form>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Visit</h4>
          <p className="mt-4 text-sm text-muted-foreground">
            12 Akin Adesola Street<br />
            Victoria Island, Lagos<br />
            Nigeria
          </p>
          <p className="mt-3 text-sm text-muted-foreground">+234 700 626 2788</p>
          <p className="mt-1 text-sm text-muted-foreground">hello@mamaput.ng</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Hours</h4>
          <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
            <li className="flex justify-between"><span>Mon–Thu</span><span>11:00 – 23:00</span></li>
            <li className="flex justify-between"><span>Fri–Sat</span><span>11:00 – 01:00</span></li>
            <li className="flex justify-between"><span>Sunday</span><span>12:00 – 22:00</span></li>
          </ul>

          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-muted-foreground transition hover:border-gold/60 hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <p>© {year ?? ""} MamaPut Hospitality Ltd. All flavours reserved.</p>
          <div className="flex gap-5">
            <Link to="/menu" className="hover:text-foreground">Menu</Link>
            <Link to="/reservations" className="hover:text-foreground">Reservations</Link>
            <Link to="/contact" className="hover:text-foreground">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
