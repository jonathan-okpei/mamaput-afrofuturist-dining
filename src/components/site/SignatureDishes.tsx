import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { DISHES, formatNGN } from "@/lib/dishes";

export function SignatureDishes() {
  return (
    <section id="signature" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Signature dishes</p>
            <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] sm:text-6xl">
              Seven plates. <span className="italic gold-text">One language.</span>
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm transition hover:border-gold/50 hover:text-gold"
          >
            See full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DISHES.map((d, i) => (
            <motion.article
              key={d.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-charcoal-2/60 transition hover:border-gold/40"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={d.image}
                  alt={d.name}
                  width={1024} height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                  {d.tags.slice(0, 2).map((t) => (
                    <span key={t} className="rounded-full border border-gold/40 bg-charcoal-2/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-gold backdrop-blur">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl">{d.name}</h3>
                  <span className="font-mono text-sm text-gold">{formatNGN(d.price)}</span>
                </div>
                <p className="mt-1 text-xs italic text-foreground/60">{d.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
