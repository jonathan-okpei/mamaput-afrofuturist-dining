import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Heart, PartyPopper } from "lucide-react";
import catering from "@/assets/catering-event.jpg";

const SERVICES = [
  { icon: Briefcase, title: "Corporate", body: "Boardroom lunches, conference buffets and executive private dining." },
  { icon: Heart,     title: "Weddings",  body: "Bespoke menus crafted with you — from traditional to modern fusion." },
  { icon: PartyPopper, title: "Private", body: "Birthdays, anniversaries and intimate dinners at your home or ours." },
];

export function CateringTeaser() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0 -z-10 opacity-30">
        <img src={catering} alt="" width={1600} height={1024} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, var(--charcoal), transparent 30%, transparent 70%, var(--charcoal))" }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Catering</p>
            <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] sm:text-6xl">
              From the table to <span className="italic gold-text">your table.</span>
            </h2>
          </div>
          <Link to="/catering" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-charcoal" style={{ background: "var(--gradient-gold)" }}>
            Plan an event <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass rounded-3xl p-8"
            >
              <s.icon className="h-7 w-7 text-gold" />
              <h3 className="mt-6 font-display text-3xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <Link to="/catering" className="mt-6 inline-flex items-center gap-1 text-sm text-gold hover:underline">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
