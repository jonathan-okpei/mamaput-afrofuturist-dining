import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/site/HeroSection";
import { StorySection } from "@/components/site/StorySection";
import { SignatureDishes } from "@/components/site/SignatureDishes";
import { WhyUs } from "@/components/site/WhyUs";
import { CateringTeaser } from "@/components/site/CateringTeaser";
import { EventsBand } from "@/components/site/EventsBand";
import { Testimonials } from "@/components/site/Testimonials";
import { ReservationTeaser } from "@/components/site/ReservationTeaser";
import { OrderTeaser } from "@/components/site/OrderTeaser";
import { GalleryStrip } from "@/components/site/GalleryStrip";
import { LocationSection } from "@/components/site/LocationSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MamaPut — Authentic Nigerian Flavours, Reimagined | Lagos" },
      { name: "description", content: "Premium Nigerian restaurant in Lagos. Heritage Jollof, Egusi, Amala, Suya and native soups in a cinematic Victoria Island dining room. Reserve, order online, or book us for events." },
      { property: "og:title", content: "MamaPut — Authentic Nigerian Flavours, Reimagined" },
      { property: "og:description", content: "Premium Nigerian dining in Lagos. Reservations, catering and online ordering." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <SignatureDishes />
      <WhyUs />
      <CateringTeaser />
      <EventsBand />
      <Testimonials />
      <ReservationTeaser />
      <OrderTeaser />
      <GalleryStrip />
      <LocationSection />
    </>
  );
}
