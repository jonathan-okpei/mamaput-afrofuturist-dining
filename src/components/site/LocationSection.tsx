import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function LocationSection() {
  return (
    <section id="visit" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Find us</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
            In the heart of <span className="italic gold-text">Lagos.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 overflow-hidden rounded-3xl border border-white/10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative aspect-[16/10] lg:col-span-3 lg:aspect-auto"
          >
            <iframe
              title="MamaPut on the map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=3.40%2C6.42%2C3.45%2C6.45&layer=mapnik&marker=6.4366%2C3.4221"
              className="h-full w-full grayscale-[40%] saturate-50"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 60%, var(--charcoal))" }} />
          </motion.div>

          <div className="bg-charcoal-2/80 p-8 lg:col-span-2 lg:p-10">
            <h3 className="font-display text-2xl">MamaPut, Victoria Island</h3>
            <div className="hairline my-6 max-w-[120px]" />
            <ul className="space-y-5 text-sm">
              <Row icon={<MapPin className="h-4 w-4" />} title="Address">
                12 Akin Adesola Street<br />Victoria Island, Lagos, Nigeria
              </Row>
              <Row icon={<Phone className="h-4 w-4" />} title="Reservations">
                +234 700 626 2788
              </Row>
              <Row icon={<Mail className="h-4 w-4" />} title="Email">
                hello@mamaput.ng
              </Row>
              <Row icon={<Clock className="h-4 w-4" />} title="Hours">
                Mon–Thu · 11:00–23:00<br />
                Fri–Sat · 11:00–01:00<br />
                Sun · 12:00–22:00
              </Row>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg border border-gold/30 text-gold">{icon}</span>
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-gold">{title}</p>
        <p className="mt-1 text-foreground/85">{children}</p>
      </div>
    </li>
  );
}
