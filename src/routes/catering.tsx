import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Briefcase, Heart, PartyPopper, Building2, Check } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import catering from "@/assets/catering-event.jpg";

const PACKAGES = [
  { icon: Briefcase, name: "Corporate", from: "₦15,000 / guest", points: ["Boardroom lunches", "All-day conference catering", "Executive private dining"] },
  { icon: Heart, name: "Weddings", from: "₦22,000 / guest", points: ["Bespoke menu design", "Traditional or fusion", "Full service team"] },
  { icon: PartyPopper, name: "Private", from: "₦18,000 / guest", points: ["In-home chef experiences", "Birthdays & anniversaries", "Intimate dinner parties"] },
  { icon: Building2, name: "Brand & Pop-ups", from: "On request", points: ["Activations & launches", "Editorial menus", "Pop-up restaurant builds"] },
];

export const Route = createFileRoute("/catering")({
  head: () => ({
    meta: [
      { title: "Catering — Nigerian Catering in Lagos | MamaPut" },
      { name: "description", content: "Premium Nigerian catering in Lagos for weddings, corporate events, private dinners and brand activations. Bespoke menus, full service teams." },
      { property: "og:title", content: "Lagos Nigerian Catering — MamaPut" },
      { property: "og:description", content: "Premium Nigerian catering for weddings, corporate events and private dinners in Lagos." },
      { property: "og:url", content: "/catering" },
    ],
    links: [{ rel: "canonical", href: "/catering" }],
  }),
  component: CateringPage,
});

function CateringPage() {
  const [form, setForm] = useState({ name: "", email: "", date: "", guests: 50, type: "Wedding", notes: "" });

  return (
    <>
      <PageHeader
        eyebrow="Catering"
        title={<>Service worth <span className="italic gold-text">serving.</span></>}
        subtitle="From a 20-cover boardroom lunch to a 600-guest wedding — Nigerian flavours delivered with hotel-grade precision across Lagos and beyond."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PACKAGES.map((p, i) => (
              <motion.div key={p.name}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass flex h-full flex-col rounded-3xl p-7">
                <p.icon className="h-7 w-7 text-gold" />
                <h3 className="mt-6 font-display text-2xl">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">from {p.from}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-foreground/80">
                      <Check className="mt-0.5 h-4 w-4 text-gold" />{pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[5/6] overflow-hidden rounded-3xl border border-white/10" style={{ boxShadow: "var(--shadow-luxury)" }}>
            <img src={catering} alt="MamaPut catering buffet service at a private event" width={1600} height={1024} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Enquiry received", { description: "Our events team will reply within one working day." });
              setForm({ name: "", email: "", date: "", guests: 50, type: "Wedding", notes: "" });
            }}
            className="glass rounded-3xl p-8 sm:p-10"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Enquire</p>
            <h2 className="mt-3 font-display text-4xl">Tell us about your event</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Input label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
              <Input label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
              <Input label="Event date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
              <Input label="Guest count" type="number" value={String(form.guests)} onChange={(v) => setForm({ ...form, guests: Number(v) })} />
              <Select label="Event type" value={form.type} onChange={(v) => setForm({ ...form, type: v })}
                      options={["Wedding", "Corporate", "Private", "Pop-up"]} className="sm:col-span-2" />
              <Textarea label="A few details" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} className="sm:col-span-2" />
            </div>
            <button
              type="submit"
              className="mt-8 inline-flex w-full justify-center rounded-full py-3.5 text-sm font-semibold text-charcoal"
              style={{ background: "var(--gradient-gold)" }}
            >
              Send enquiry
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function Input({ label, value, onChange, type = "text", required, className = "" }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; className?: string }) {
  return (
    <label className={`block rounded-2xl border border-white/10 bg-charcoal/60 px-4 py-3 ${className}`}>
      <span className="text-[10px] uppercase tracking-[0.2em] text-gold">{label}</span>
      <input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)}
             className="mt-1 w-full bg-transparent text-sm outline-none [color-scheme:dark]" />
    </label>
  );
}
function Textarea({ label, value, onChange, className = "" }: { label: string; value: string; onChange: (v: string) => void; className?: string }) {
  return (
    <label className={`block rounded-2xl border border-white/10 bg-charcoal/60 px-4 py-3 ${className}`}>
      <span className="text-[10px] uppercase tracking-[0.2em] text-gold">{label}</span>
      <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)}
                className="mt-1 w-full resize-none bg-transparent text-sm outline-none" />
    </label>
  );
}
function Select({ label, value, onChange, options, className = "" }: { label: string; value: string; onChange: (v: string) => void; options: string[]; className?: string }) {
  return (
    <label className={`block rounded-2xl border border-white/10 bg-charcoal/60 px-4 py-3 ${className}`}>
      <span className="text-[10px] uppercase tracking-[0.2em] text-gold">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full bg-transparent text-sm outline-none">
        {options.map((o) => <option key={o} value={o} className="bg-charcoal">{o}</option>)}
      </select>
    </label>
  );
}
