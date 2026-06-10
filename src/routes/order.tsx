import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/PageHeader";
import { DISHES, formatNGN } from "@/lib/dishes";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order Online — MamaPut Lagos Nigerian Delivery" },
      { name: "description", content: "Order MamaPut's signature Nigerian dishes for delivery across Lagos — Jollof, Egusi, Suya, Pepper Soup and more." },
      { property: "og:title", content: "Order MamaPut online — Lagos delivery" },
      { property: "og:description", content: "Nigerian food delivery across Lagos from MamaPut." },
      { property: "og:url", content: "/order" },
    ],
    links: [{ rel: "canonical", href: "/order" }],
  }),
  component: OrderPage,
});

type Cart = Record<string, number>;

function OrderPage() {
  const [cart, setCart] = useState<Cart>({});

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const sub = (id: string) =>
    setCart((c) => {
      const n = (c[id] ?? 0) - 1;
      const next = { ...c };
      if (n <= 0) delete next[id]; else next[id] = n;
      return next;
    });
  const remove = (id: string) => setCart((c) => { const n = { ...c }; delete n[id]; return n; });

  const items = useMemo(
    () => Object.entries(cart).map(([id, qty]) => ({ ...DISHES.find((d) => d.id === id)!, qty })),
    [cart],
  );
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = items.length ? 2500 : 0;

  return (
    <>
      <PageHeader
        eyebrow="Order online"
        title={<>From our fire <span className="italic gold-text">to your door.</span></>}
        subtitle="Delivery across Lagos Island & Mainland in insulated kits. Add a dish to start an order."
      />

      <section className="pb-24 pt-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_380px]">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {DISHES.map((d, i) => (
              <motion.article key={d.id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.04 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-charcoal-2/60">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={d.image} alt={d.name} width={1024} height={1024} loading="lazy"
                       className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl">{d.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{d.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="font-mono text-sm text-gold">{formatNGN(d.price)}</span>
                    {cart[d.id] ? (
                      <div className="flex items-center gap-2 rounded-full border border-white/10 px-1.5 py-1">
                        <button onClick={() => sub(d.id)} aria-label="Remove one" className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/5"><Minus className="h-3 w-3" /></button>
                        <span className="min-w-4 text-center text-sm">{cart[d.id]}</span>
                        <button onClick={() => add(d.id)} aria-label="Add one" className="grid h-7 w-7 place-items-center rounded-full text-charcoal" style={{ background: "var(--gradient-gold)" }}><Plus className="h-3 w-3" /></button>
                      </div>
                    ) : (
                      <button onClick={() => add(d.id)} className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold text-charcoal"
                              style={{ background: "var(--gradient-gold)" }}>
                        <Plus className="h-3 w-3" /> Add
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-gold" />
                <h2 className="font-display text-2xl">Your basket</h2>
              </div>
              <div className="hairline my-4" />
              {items.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nothing here yet. Add a dish from the menu.</p>
              ) : (
                <ul className="space-y-3">
                  {items.map((i) => (
                    <li key={i.id} className="flex gap-3">
                      <img src={i.image} alt={i.name} className="h-14 w-14 rounded-lg object-cover" />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm">{i.name}</p>
                          <button onClick={() => remove(i.id)} aria-label="Remove" className="text-muted-foreground hover:text-foreground"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{i.qty} × {formatNGN(i.price)}</span>
                          <span className="font-mono text-xs text-gold">{formatNGN(i.qty * i.price)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 space-y-2 text-sm">
                <Row label="Subtotal" value={formatNGN(subtotal)} />
                <Row label="Delivery" value={delivery ? formatNGN(delivery) : "—"} />
                <div className="hairline my-3" />
                <Row label="Total" value={formatNGN(subtotal + delivery)} bold />
              </div>

              <button
                disabled={!items.length}
                onClick={() => {
                  const lines = items.map((i) => `• ${i.qty} × ${i.name} — ${formatNGN(i.qty * i.price)}`).join("\n");
                  const message =
                    `Hello MamaPut, I'd like to place an order:\n\n${lines}\n\n` +
                    `Subtotal: ${formatNGN(subtotal)}\n` +
                    `Delivery: ${delivery ? formatNGN(delivery) : "—"}\n` +
                    `Total: ${formatNGN(subtotal + delivery)}\n\n` +
                    `Please confirm availability and delivery time. Thank you!`;
                  const url = `https://wa.me/2347006262788?text=${encodeURIComponent(message)}`;
                  window.open(url, "_blank", "noopener,noreferrer");
                  toast.success("Opening WhatsApp", { description: "Send the message to confirm your order." });
                }}
                className="mt-6 inline-flex w-full justify-center rounded-full py-3 text-sm font-semibold text-charcoal transition disabled:cursor-not-allowed disabled:opacity-40"
                style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
              >
                Checkout on WhatsApp
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex items-center justify-between ${bold ? "text-base" : "text-muted-foreground"}`}>
      <span>{label}</span>
      <span className={bold ? "font-mono text-gold" : "font-mono"}>{value}</span>
    </div>
  );
}
