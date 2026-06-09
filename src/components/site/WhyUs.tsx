import { motion } from "framer-motion";
import { Leaf, Flame, Bike, Sparkles } from "lucide-react";

const ITEMS = [
  { icon: Leaf,     title: "Market-Sourced Ingredients", body: "We shop the markets at dawn — palm fruit from Edo, ofada from Ogun, peppers from Mile 12." },
  { icon: Flame,    title: "Recipes Kept by Heart",      body: "Heritage techniques refined over decades, plated with modern restraint and precision." },
  { icon: Bike,     title: "Delivery That Respects Heat", body: "Insulated, GPS-tracked dispatch across Lagos Island & Mainland — your jollof arrives smoking." },
  { icon: Sparkles, title: "An Evening Worth Dressing For", body: "Velvet booths, amber lighting, attentive service. A room built for first dates and tenth anniversaries." },
];

export function WhyUs() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Why MamaPut</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
            Small details. <span className="italic gold-text">Big difference.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition hover:border-gold/50"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl text-charcoal" style={{ background: "var(--gradient-gold)" }}>
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
              <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition group-hover:opacity-100"
                   style={{ background: "var(--gradient-gold)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
