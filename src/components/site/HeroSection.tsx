import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDown, UtensilsCrossed, Sparkles } from "lucide-react";
import heroBg from "@/assets/dish-jollof.jpg";

export function HeroSection() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt="Smoked party jollof rice with grilled beef"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in oklab, var(--charcoal) 75%, transparent) 0%, color-mix(in oklab, var(--charcoal) 55%, transparent) 40%, color-mix(in oklab, var(--charcoal) 85%, transparent) 100%)",
          }}
        />
      </div>

      {/* Backdrop blooms */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--emerald), transparent 60%)" }}
        />
        <div
          className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full opacity-25 blur-3xl animate-glow"
          style={{ background: "radial-gradient(circle, var(--amber-glow), transparent 60%)" }}
        />
      </div>

      {/* Marquee dish names — directly under the nav */}
      <div className="relative z-10 overflow-hidden border-y border-white/5 bg-charcoal/30 py-3 backdrop-blur-sm">
        <div className="flex w-max animate-marquee gap-12 text-xs uppercase tracking-[0.3em] text-foreground/50 sm:text-sm">
          {[...Array(2)].flatMap((_, k) =>
            [
              "Jollof Rice",
              "Egusi & Pounded Yam",
              "Amala · Ewedu",
              "Suya",
              "Pepper Soup",
              "Ofada Rice",
              "Native Soups",
              "Banga",
            ].map((n) => (
              <span key={`${k}-${n}`} className="flex items-center gap-12">
                <span className="text-gold">✦</span>
                {n}
              </span>
            )),
          )}
        </div>
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center px-4 pt-16 pb-16 text-center sm:px-6 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-charcoal-2/60 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-gold backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5" /> Lagos · Est. 2018
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-8 max-w-5xl font-display text-5xl font-medium leading-[0.95] sm:text-7xl lg:text-[8rem]"
        >
          Authentic <span className="italic gold-text">Nigerian</span>
          <br /> Flavours, <span className="italic">Reimagined.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-8 max-w-xl text-base text-foreground/85 sm:text-lg"
        >
          A premium Nigerian dining house in the heart of Lagos —
          where heritage recipes meet modern technique, served under
          warm amber light.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link
            to="/reservations"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold text-charcoal transition hover:scale-[1.02]"
            style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
          >
            <UtensilsCrossed className="h-4 w-4" />
            Reserve a Table
          </Link>
          <Link
            to="/order"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur transition hover:border-gold/50 hover:bg-white/10"
          >
            Order Online
          </Link>
        </motion.div>

        {/* Scroll cue — under the buttons, at the bottom of the hero */}
        <motion.a
          href="#story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-auto flex flex-col items-center gap-2 pt-16 text-xs uppercase tracking-[0.3em] text-foreground/60 hover:text-gold"
        >
          Scroll
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
