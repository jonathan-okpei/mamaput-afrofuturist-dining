import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/PageHeader";
import { z } from "zod";

const search = z.object({
  date: z.string().optional(),
  guests: z.coerce.number().optional(),
  time: z.string().optional(),
});

export const Route = createFileRoute("/reservations")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Reservations — MamaPut Lagos" },
      { name: "description", content: "Reserve a table at MamaPut, premium Nigerian dining in Victoria Island, Lagos. Choose a date, time and party size." },
      { property: "og:title", content: "Book a table at MamaPut Lagos" },
      { property: "og:description", content: "Reservations for Nigerian fine dining in Victoria Island, Lagos." },
      { property: "og:url", content: "/reservations" },
    ],
    links: [{ rel: "canonical", href: "/reservations" }],
  }),
  component: ReservationsPage,
});

const TIMES = ["12:00", "12:30", "13:00", "13:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

function ReservationsPage() {
  const sp = Route.useSearch();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: sp.date ?? "",
    time: sp.time ?? "19:30",
    guests: sp.guests ?? 2,
    seating: "Main Room",
    notes: "",
  });
  useEffect(() => {
    if (!form.date) setForm((f) => ({ ...f, date: new Date().toISOString().slice(0, 10) }));
     
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Reservations"
        title={<>A table, <span className="italic gold-text">held for you.</span></>}
        subtitle="Bookings open six weeks in advance. For parties larger than eight, please email reservations@mamaput.ng."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <motion.form
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Table requested", {
                description: `${form.guests} guest${form.guests === 1 ? "" : "s"} · ${form.date} · ${form.time}. Confirmation email on its way.`,
              });
            }}
            className="glass rounded-3xl p-8 sm:p-10"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Full name"><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="inp" /></F>
              <F label="Phone"><input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="inp" /></F>
              <F label="Email" className="sm:col-span-2"><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="inp" /></F>
              <F label="Date"><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="inp [color-scheme:dark]" /></F>
              <F label="Time">
                <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="inp">
                  {TIMES.map((t) => <option key={t} className="bg-charcoal">{t}</option>)}
                </select>
              </F>
              <F label="Guests">
                <select value={form.guests} onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })} className="inp">
                  {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n} className="bg-charcoal">{n} {n === 1 ? "guest" : "guests"}</option>
                  ))}
                </select>
              </F>
              <F label="Seating">
                <select value={form.seating} onChange={(e) => setForm({ ...form, seating: e.target.value })} className="inp">
                  {["Main Room", "Bar Counter", "Garden Terrace", "Chef's Table"].map((s) => (
                    <option key={s} className="bg-charcoal">{s}</option>
                  ))}
                </select>
              </F>
              <F label="Notes (allergies, occasion)" className="sm:col-span-2">
                <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="inp resize-none" />
              </F>
            </div>
            <button type="submit" className="mt-8 inline-flex w-full justify-center rounded-full py-3.5 text-sm font-semibold text-charcoal"
                    style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
              Confirm reservation
            </button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              We hold tables for 15 minutes past the reserved time.
            </p>
          </motion.form>
        </div>
      </section>

      <style>{`.inp{margin-top:.25rem;width:100%;background:transparent;font-size:.875rem;outline:none}`}</style>
    </>
  );
}

function F({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block rounded-2xl border border-white/10 bg-charcoal/60 px-4 py-3 ${className}`}>
      <span className="text-[10px] uppercase tracking-[0.2em] text-gold">{label}</span>
      {children}
    </label>
  );
}
