import { motion } from "framer-motion";

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <header className="relative isolate overflow-hidden pt-40 pb-20" style={{ background: "var(--gradient-hero)" }}>
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
             style={{ background: "radial-gradient(circle, var(--emerald), transparent 70%)" }} />
      </div>
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="text-xs font-medium uppercase tracking-[0.4em] text-gold"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.05 }}
          className="mt-6 font-display text-5xl leading-[1.02] sm:text-7xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base text-foreground/75 sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </header>
  );
}
