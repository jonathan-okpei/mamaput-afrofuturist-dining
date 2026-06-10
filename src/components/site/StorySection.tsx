import { motion } from "framer-motion";
import heritage from "@/assets/story-heritage.jpg";

export function StorySection() {
  return (
    <section id="story" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
           style={{ background: "radial-gradient(circle, var(--emerald), transparent 70%)" }} />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10"
               style={{ boxShadow: "var(--shadow-luxury)" }}>
            <img
              src={heritage}
              alt="Okra soup with prawns and assorted meat — a MamaPut signature"
              width={1024} height={1280}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-gold/30 bg-charcoal-2/90 px-6 py-5 backdrop-blur sm:block"
               style={{ boxShadow: "var(--shadow-gold)" }}>
            <p className="font-display text-3xl gold-text">7+</p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Years of mastery</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Our story</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
            Heritage on the <span className="italic gold-text">plate</span>,<br />
            the future on the table.
          </h2>
          <div className="hairline my-8 max-w-xs" />
          <p className="text-base leading-relaxed text-foreground/75">
            MamaPut began as a small kitchen in Surulere, where our founder cooked
            the dishes her grandmother served at family gatherings — recipes
            written nowhere, kept everywhere. Today we plate those same flavours
            for a new generation: clarified palm oil, slow-simmered native
            broths, locally milled yam, and a respect for the ingredients
            that built Nigerian cooking.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/75">
            It is the past, served warm. And it is what comes next.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { k: "200+", v: "Recipes preserved" },
              { k: "12", v: "Native broths" },
              { k: "Daily", v: "Market-sourced" },
            ].map((m) => (
              <div key={m.v}>
                <p className="font-display text-3xl text-gold">{m.k}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{m.v}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
