import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const QUOTES = [
  { name: "Adaeze O.", role: "Lagos diner", body: "The smoked jollof tasted like a memory I didn't know I had. The room is gorgeous; service is faultless." },
  { name: "Tunde A.",  role: "Banker, VI", body: "We host clients here every month. Nobody leaves without asking how to book again." },
  { name: "Sarah K.",  role: "Bride, '25",  body: "MamaPut catered our traditional wedding for 320. Faultless food, gracious service, on time, on budget." },
  { name: "Femi B.",   role: "Editor",      body: "Easily the most considered Nigerian dining experience in Lagos right now." },
];

export function Testimonials() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Praise</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
            Said about <span className="italic gold-text">MamaPut.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {QUOTES.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass relative flex h-full flex-col justify-between rounded-3xl p-7"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-gold/30" />
              <div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-xl leading-snug">"{q.body}"</blockquote>
              </div>
              <figcaption className="mt-8">
                <div className="text-sm font-medium">{q.name}</div>
                <div className="text-xs text-muted-foreground">{q.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
