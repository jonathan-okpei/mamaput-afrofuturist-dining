import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/site/PageHeader";
import jollof from "@/assets/dish-jollof.jpg";
import egusi from "@/assets/dish-egusi.jpg";
import suya from "@/assets/dish-suya.jpg";
import amala from "@/assets/dish-amala.jpg";
import pepperSoup from "@/assets/dish-pepper-soup.jpg";
import ofada from "@/assets/dish-ofada.jpg";
import native from "@/assets/dish-native.jpg";
import interior from "@/assets/interior-hero.jpg";
import catering from "@/assets/catering-event.jpg";
import events from "@/assets/events-band.jpg";
import heritage from "@/assets/story-heritage.jpg";

const IMAGES = [
  { src: jollof, alt: "Smoked party jollof", h: "tall" },
  { src: interior, alt: "Dining room", h: "wide" },
  { src: suya, alt: "Suya skewers", h: "short" },
  { src: egusi, alt: "Egusi and pounded yam", h: "tall" },
  { src: catering, alt: "Catering setup", h: "wide" },
  { src: amala, alt: "Amala and ewedu", h: "short" },
  { src: heritage, alt: "Chef portrait", h: "tall" },
  { src: events, alt: "Event hall", h: "wide" },
  { src: pepperSoup, alt: "Pepper soup", h: "short" },
  { src: ofada, alt: "Ofada and ayamase", h: "tall" },
  { src: native, alt: "Banga native soup", h: "short" },
];

const sizes: Record<string, string> = { tall: "row-span-2", wide: "col-span-2", short: "" };

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — MamaPut Lagos | Food, Room & Events" },
      { name: "description", content: "Photo gallery of MamaPut's signature dishes, dining room and events in Lagos." },
      { property: "og:title", content: "MamaPut Gallery — Lagos" },
      { property: "og:description", content: "Photos of MamaPut's food, room and events." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title={<>Look <span className="italic gold-text">closer.</span></>} />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4">
            {IMAGES.map((img, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.04 }}
                className={`${sizes[img.h]} group relative overflow-hidden rounded-2xl border border-white/10`}
              >
                <img src={img.src} alt={img.alt} loading="lazy"
                     className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent p-4 text-xs uppercase tracking-[0.2em] text-foreground/0 transition group-hover:text-foreground/80">
                  {img.alt}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
