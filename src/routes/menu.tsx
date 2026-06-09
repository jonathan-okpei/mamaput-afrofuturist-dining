import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/site/PageHeader";
import { DISHES, formatNGN, type Dish } from "@/lib/dishes";

const CATS: (Dish["category"] | "All")[] = ["All", "Signatures", "Rice", "Soups", "Grill"];

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — MamaPut Lagos | Jollof, Egusi, Suya & Native Soups" },
      { name: "description", content: "The full MamaPut menu — signature Nigerian dishes including smoked jollof, egusi & pounded yam, suya, ofada, amala and native soups." },
      { property: "og:title", content: "Menu — MamaPut Lagos" },
      { property: "og:description", content: "The full MamaPut menu of signature Nigerian dishes in Lagos." },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const list = cat === "All" ? DISHES : DISHES.filter((d) => d.category === cat);

  return (
    <>
      <PageHeader
        eyebrow="The Menu"
        title={<>Plates of <span className="italic gold-text">Nigeria.</span></>}
        subtitle="Seasonal seven-course tastings, à la carte signatures, and a wine list curated for spice. Prices are in Nigerian Naira."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition ${cat === c ? "border-gold/60 bg-gold text-charcoal" : "border-white/10 text-foreground/70 hover:border-gold/40 hover:text-gold"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((d, i) => (
              <motion.article
                key={d.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-charcoal-2/60 transition hover:border-gold/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={d.image} alt={d.name} width={1024} height={1024} loading="lazy"
                       className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{d.category}</p>
                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl">{d.name}</h3>
                    <span className="font-mono text-sm text-gold">{formatNGN(d.price)}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
