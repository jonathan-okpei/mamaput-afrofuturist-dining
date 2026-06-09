import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { LocationSection } from "@/components/site/LocationSection";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location — MamaPut Lagos" },
      { name: "description", content: "Visit MamaPut at 12 Akin Adesola Street, Victoria Island, Lagos. Reservations, catering enquiries and contact details." },
      { property: "og:title", content: "Contact MamaPut Lagos" },
      { property: "og:description", content: "Visit, call or email MamaPut — Victoria Island, Lagos." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>Come find <span className="italic gold-text">us.</span></>}
                  subtitle="Walk-ins welcome at the bar counter. For tables, reservations are advised." />
      <LocationSection />
    </>
  );
}
