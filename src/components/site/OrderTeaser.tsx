import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Plus, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { DISHES, formatNGN } from "@/lib/dishes";

export function OrderTeaser() {
  const featured = DISHES.slice(0, 4);

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Order online</p>
            <h2 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] sm:text-6xl">
              The menu, <span className="italic gold-text">delivered hot.</span>
            </h2>
          </div>
          <Link to="/order" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm transition hover:border-gold/50 hover:text-gold">
            Full ordering menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-charcoal-2/70"
            >
              <div className="relative aspect-square overflow-hidden">
                <img src={d.image} alt={d.name} width={1024} height={1024} loading="lazy"
                     className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg">{d.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-mono text-sm text-gold">{formatNGN(d.price)}</span>
                  <button
                    onClick={() => toast.success(`${d.name} added`, { description: "Continue to checkout from the order page." })}
                    aria-label={`Add ${d.name}`}
                    className="grid h-9 w-9 place-items-center rounded-full text-charcoal transition hover:scale-110"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
