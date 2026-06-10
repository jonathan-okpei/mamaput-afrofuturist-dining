import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import events from "@/assets/event-setting.jpg";

export function EventsBand() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative h-[60vh] min-h-[480px] w-full">
        <img src={events} alt="MamaPut private event hall" width={1920} height={1080} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, color-mix(in oklab, var(--charcoal) 70%, transparent), color-mix(in oklab, var(--charcoal) 60%, transparent))" }} />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-[0.4em] text-gold"
          >
            Private events
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}
            className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] sm:text-7xl"
          >
            Take over the <span className="italic gold-text">room.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-6 max-w-xl text-foreground/80"
          >
            Buyouts, listening parties, supper clubs and brand launches.
            Our 80-cover Lagos room is yours, sound, lights and kitchen included.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8"
          >
            <Link to="/events" className="inline-flex rounded-full border border-gold/60 px-7 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-charcoal">
              Enquire about events
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
