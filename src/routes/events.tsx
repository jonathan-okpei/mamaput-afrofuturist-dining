import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Music, Wine, Users2, Camera } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import eventSetting from "@/assets/event-setting.jpg";
import eventOutdoor from "@/assets/event-outdoor.jpg";
import eventPatio from "@/assets/event-patio.jpg";
import { Link } from "@tanstack/react-router";

const KIND = [
  { icon: Wine, title: "Supper Clubs", body: "Themed tasting evenings of 30–60 with our chef hosting." },
  { icon: Music, title: "Listening Parties", body: "Album launches, DJ sets and afrobeat showcases with full bar." },
  { icon: Users2, title: "Buyouts", body: "Take the room. 80 covers, sound, lighting and kitchen included." },
  { icon: Camera, title: "Brand Activations", body: "Editorial shoots, launches and PR dinners with curated menus." },
];

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Private Hire — MamaPut Lagos" },
      { name: "description", content: "Host private events, listening parties, brand activations and buyouts at MamaPut Lagos. Full kitchen, bar, sound and lighting included." },
      { property: "og:title", content: "Events & Private Hire — MamaPut" },
      { property: "og:description", content: "Private events and full restaurant buyouts at MamaPut Lagos." },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Events"
        title={<>Evenings, <span className="italic gold-text">staged.</span></>}
        subtitle="A purpose-built 80-cover room with full kitchen, programmable lighting and a Funktion-One sound rig. Yours, on request."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {KIND.map((k, i) => (
              <motion.div key={k.title}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass rounded-3xl p-7">
                <k.icon className="h-7 w-7 text-gold" />
                <h3 className="mt-6 font-display text-2xl">{k.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{k.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-3">
          {[eventSetting, eventOutdoor, eventPatio].map((src, i) => (
            <motion.img
              key={i} src={src} alt="MamaPut event spaces"
              loading="lazy"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="aspect-[4/3] w-full rounded-3xl border border-white/10 object-cover"
            />
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-4xl sm:text-5xl">Plan your evening with us.</h2>
          <p className="mt-4 text-muted-foreground">Email <a className="text-gold hover:underline" href="mailto:events@mamaput.ng">events@mamaput.ng</a> or use our enquiry form on the catering page.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/catering" className="rounded-full px-7 py-3 text-sm font-semibold text-charcoal" style={{ background: "var(--gradient-gold)" }}>Start an enquiry</Link>
            <Link to="/reservations" className="rounded-full border border-white/10 px-7 py-3 text-sm">Book a table</Link>
          </div>
        </div>
      </section>
    </>
  );
}
