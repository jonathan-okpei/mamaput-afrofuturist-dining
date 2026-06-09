import { Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, UtensilsCrossed, Sparkles } from "lucide-react";

const Hero3D = lazy(() => import("./Hero3D").then((m) => ({ default: m.Hero3D })));

export function HeroSection() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [allow3D, setAllow3D] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAllow3D(!reduced);
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={(e) => {
        const r = containerRef.current?.getBoundingClientRect();
        if (!r) return;
        setPointer({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      className="relative isolate min-h-[100svh] overflow-hidden pt-28"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Backdrop blooms */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
             style={{ background: "radial-gradient(circle, var(--emerald), transparent 60%)" }} />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl animate-glow"
             style={{ background: "radial-gradient(circle, var(--amber-glow), transparent 60%)" }} />
      </div>

      {/* 3D scene */}
      <div className="absolute inset-0 -z-0">
        {allow3D ? (
          <Suspense fallback={null}>
            <Hero3D pointer={pointer} />
          </Suspense>
        ) : null}
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pt-12 text-center sm:px-6 lg:pt-20">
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
          className="mt-8 max-w-xl text-base text-foreground/75 sm:text-lg"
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

        {/* Marquee dish names */}
        <div className="absolute bottom-24 left-0 right-0 overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 text-sm uppercase tracking-[0.3em] text-foreground/30">
            {[...Array(2)].flatMap((_, k) => (
              ["Jollof Rice", "Egusi & Pounded Yam", "Amala · Ewedu", "Suya", "Pepper Soup", "Ofada Rice", "Native Soups", "Banga"].map((n) => (
                <span key={`${k}-${n}`} className="flex items-center gap-12">
                  <span>✦</span>{n}
                </span>
              ))
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href="#story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground/50"
        >
          Scroll
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
