# MamaPut — Premium Nigerian Restaurant Website

A cinematic, Afrofuturistic luxury site for MamaPut (Lagos). Nigerian flag palette (emerald/forest green + white) accented with gold and warm amber over deep charcoal. Built on the existing TanStack Start stack with Tailwind v4 tokens, React Three Fiber for 3D, and Framer Motion for choreography.

## Tech approach

- **3D**: `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` for the hero food showcase, signature dish rotators, and ambient particle systems. Use stylized procedural geometries (torus knots, lathe-generated bowls, instanced rice particles) plus emissive materials, bloom, and depth-of-field — no heavy external GLB downloads required, keeps bundle lean and 60fps.
- **Motion**: `framer-motion` for section transitions, parallax, glassmorphism cards, scroll-linked reveals.
- **Styling**: Tailwind v4 tokens in `src/styles.css` — emerald, forest, ivory, gold, amber, charcoal, plus gradient + shadow tokens. Premium type pairing: **Cormorant Garamond** (display headings, luxurious) + **Inter** (body) + a touch of **Space Grotesk** for numerics/labels. Loaded via `<link>` in `__root.tsx`.
- **Imagery**: Generated hero/gallery food photography (Jollof, Egusi+Pounded Yam, Amala+Ewedu, Suya, Pepper Soup, Ofada, Native Soup) — used both as 2D gallery shots and as textures on 3D plates in hero.
- **Routing**: Multi-route content site (SEO best practice). Each route gets unique `head()` meta.
- **Forms**: Reservation uses shadcn form + datepicker; submission stored client-side for now (no backend in scope — Cloud not enabled). Newsletter and reservation will toast confirmation. We can wire to Lovable Cloud later if requested.

## Routes

```
src/routes/
  __root.tsx          shell, fonts, nav, footer
  index.tsx           hero + story + signature + why + testimonials teasers + CTAs
  menu.tsx            full signature dishes with 3D cards
  catering.tsx        corporate/weddings/private events
  events.tsx          private bookings, event hosting
  reservations.tsx    full reservation flow (date/time/guests)
  order.tsx           online ordering with add-to-cart
  gallery.tsx         masonry image gallery
  contact.tsx         location map + contact details
```

Home page packs every section as a scroll narrative; dedicated routes provide depth + SEO surface.

## Sections (home)

1. **Hero** — Three.js canvas: floating stylized jollof bowl, suya skewer, pepper soup pot, particles (rice grains, steam, embers). Cursor parallax rotates camera + tilts dishes; amber rim light pulses. Big serif headline "Authentic Nigerian Flavours, Reimagined." + dual CTAs (Reserve / Order) + scroll cue.
2. **Story** — split layout, generated heritage photo, gold-accent serif copy on charcoal, parallax.
3. **Signature Dishes** — horizontal scroll of 7 dish cards; each card has a mini R3F canvas with a rotating stylized plate + emissive glow on hover, ingredient chips animate in.
4. **Why MamaPut** — 4-up glassmorphic feature grid (Premium Ingredients, Authentic Recipes, Fast Delivery, Exceptional Experience) with gold iconography.
5. **Catering** — banded section, 3 service cards (Corporate, Weddings, Private), CTA to /catering.
6. **Events** — cinematic full-width band with overlay copy, CTA to /events.
7. **Testimonials** — auto-rotating carousel of elegant quote cards with subtle 3D tilt.
8. **Reservation teaser** — inline date/guests picker → routes to /reservations to complete.
9. **Order teaser** — 4 featured dishes with Add buttons (toast confirmation).
10. **Gallery** — masonry preview, link to /gallery.
11. **Location** — embedded map iframe (OpenStreetMap, no key needed) of Lagos pin + address card.
12. **Footer** — newsletter, hours, contacts, socials, fine print.

## Design tokens (added to `src/styles.css`)

```
--emerald: oklch(0.55 0.16 150)
--forest:  oklch(0.32 0.10 155)
--ivory:   oklch(0.97 0.01 95)
--gold:    oklch(0.80 0.13 85)
--amber:   oklch(0.72 0.17 60)
--charcoal:oklch(0.18 0.01 240)
--gradient-hero:  radial-gradient(ellipse at top, var(--forest), var(--charcoal))
--gradient-gold:  linear-gradient(135deg, var(--gold), var(--amber))
--shadow-luxury:  0 30px 80px -20px color-mix(in oklab, var(--emerald) 40%, transparent)
--shadow-glow:    0 0 60px color-mix(in oklab, var(--amber) 50%, transparent)
```

Dark-first theme (charcoal base, ivory text); light alt available but home defaults to dark cinematic.

## 3D performance plan

- Single shared R3F canvas per section, `dpr={[1, 1.6]}`, `frameloop="demand"` where idle.
- Disable hero canvas on `prefers-reduced-motion`; fallback to a static hero image.
- Lazy-load all R3F sections below the fold via `React.lazy` + `Suspense`.
- Cap particles to ~150 instanced meshes.

## SEO

- Per-route `head()` with title, description, og:* targeting "Nigerian restaurant Lagos", "Lagos catering", etc.
- JSON-LD `Restaurant` schema on home (address, cuisine, priceRange, openingHours).
- Single H1 per route. Alt text on every generated image.
- Canonical on leaves only.

## Dependencies to add

`three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `framer-motion`, `embla-carousel-react` (already common). shadcn `button`, `card`, `input`, `calendar`, `popover`, `select`, `toast`, `sonner`, `form` (add what's missing).

## Out of scope (call out)

- No backend wiring: reservations/orders/newsletter show success toasts only. Wiring to Lovable Cloud (DB + email) can be a follow-up.
- No real Google Maps key — using OSM iframe. Swap to Google Maps connector if desired.
- Stylized 3D food (not photoreal GLB models) — keeps performance and bundle size in line while looking premium. Photoreal hero food is conveyed through generated 2D imagery composited with the 3D scene.

Ready to build on approval.