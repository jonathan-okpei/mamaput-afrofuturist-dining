import { Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Calendar as CalendarIcon, Users, Clock, ArrowRight } from "lucide-react";

const TIMES = ["12:00", "13:30", "18:00", "19:30", "21:00"];

export function ReservationTeaser() {
  const navigate = useNavigate();
  const [date, setDate] = useState("");
  useEffect(() => { setDate(new Date().toISOString().slice(0, 10)); }, []);
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState("19:30");

  return (
    <section id="reserve" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Reservations</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
              Pull up a <span className="italic gold-text">chair.</span>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Tables fill quickly on Thursdays through Saturdays. Choose your
              evening and we'll have the room ready.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Parties of 8+ should email <a className="text-gold hover:underline" href="mailto:reservations@mamaput.ng">reservations@mamaput.ng</a>.
            </p>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/reservations", search: { date, guests, time } as never });
            }}
            className="glass rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Date" icon={<CalendarIcon className="h-4 w-4" />}>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                       className="w-full bg-transparent text-sm outline-none [color-scheme:dark]" />
              </Field>
              <Field label="Guests" icon={<Users className="h-4 w-4" />}>
                <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-transparent text-sm outline-none">
                  {[1,2,3,4,5,6,7,8].map((n) => (
                    <option key={n} value={n} className="bg-charcoal">{n} {n === 1 ? "guest" : "guests"}</option>
                  ))}
                </select>
              </Field>
              <Field label="Time" icon={<Clock className="h-4 w-4" />}>
                <select value={time} onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-transparent text-sm outline-none">
                  {TIMES.map((t) => <option key={t} value={t} className="bg-charcoal">{t}</option>)}
                </select>
              </Field>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-charcoal"
              style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
            >
              Find a table <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Or <Link to="/reservations" className="text-gold hover:underline">complete the full booking form</Link>
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block rounded-2xl border border-white/10 bg-charcoal/60 px-4 py-3">
      <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gold">{icon}{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
