import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import jollof from "@/assets/dish-jollof.jpg";
import egusi from "@/assets/dish-egusi.jpg";
import suya from "@/assets/dish-suya.jpg";
import amala from "@/assets/dish-amala.jpg";
import pepperSoup from "@/assets/dish-pepper-soup.jpg";
import ofada from "@/assets/dish-ofada.jpg";
import interior from "@/assets/interior-hero.jpg";
import catering from "@/assets/catering-event.jpg";

const IMAGES = [
  { src: jollof, h: "tall", alt: "Smoked party jollof" },
  { src: interior, h: "wide", alt: "MamaPut dining room" },
  { src: suya, h: "short", alt: "Aged suya skewers" },
  { src: egusi, h: "tall", alt: "Egusi and pounded yam" },
  { src: catering, h: "wide", alt: "Event catering setup" },
  { src: amala, h: "short", alt: "Amala and ewedu" },
  { src: pepperSoup, h: "tall", alt: "Catfish pepper soup" },
  { src: ofada, h: "short", alt: "Ofada and ayamase" },
];

const sizes: Record<string, string> = {
  tall: "row-span-2",
  wide: "col-span-2",
  short: "",
};

export function GalleryStrip() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Gallery</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
              A room, in <span className="italic gold-text">moments.</span>
            </h2>
          </div>
          <Link to="/gallery" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm transition hover:border-gold/50 hover:text-gold">
            Open gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4">
          {IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`${sizes[img.h]} group relative overflow-hidden rounded-2xl border border-white/10`}
            >
              <img src={img.src} alt={img.alt} loading="lazy"
                   className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
