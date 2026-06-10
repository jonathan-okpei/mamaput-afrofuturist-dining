import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page is off the menu. Let's get you back to the table.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Something went wrong in the kitchen
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Please try again — we'll have the next course out shortly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1a1a1a" },
      { title: "MamaPut — Authentic Nigerian Flavours, Reimagined | Lagos" },
      { name: "description", content: "MamaPut is a premium Nigerian restaurant in Lagos serving Jollof, Egusi, Amala, Suya and signature native soups — plus catering for weddings, corporate and private events." },
      { name: "author", content: "MamaPut" },
      { property: "og:site_name", content: "MamaPut" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "MamaPut — Authentic Nigerian Flavours, Reimagined | Lagos" },
      { property: "og:description", content: "MamaPut is a premium Nigerian restaurant in Lagos serving Jollof, Egusi, Amala, Suya and signature native soups — plus catering for weddings, corporate and private events." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MamaPut — Authentic Nigerian Flavours, Reimagined | Lagos" },
      { name: "twitter:description", content: "MamaPut is a premium Nigerian restaurant in Lagos serving Jollof, Egusi, Amala, Suya and signature native soups — plus catering for weddings, corporate and private events." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c96bfa2e-a651-4c44-ba13-c135eded6daa/id-preview-39e27338--75ce8a4d-2acb-457c-85eb-44d541cc2406.lovable.app-1781052392851.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c96bfa2e-a651-4c44-ba13-c135eded6daa/id-preview-39e27338--75ce8a4d-2acb-457c-85eb-44d541cc2406.lovable.app-1781052392851.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600&display=swap" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Restaurant",
        name: "MamaPut",
        servesCuisine: ["Nigerian", "West African"],
        priceRange: "$$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "12 Akin Adesola Street, Victoria Island",
          addressLocality: "Lagos",
          addressRegion: "Lagos State",
          addressCountry: "NG",
        },
        telephone: "+234 700 626 2788",
        url: "/",
        openingHours: ["Mo-Su 11:00-23:00"],
      }),
    }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="grain min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main>
          <Outlet />
        </main>
        <SiteFooter />
        <Toaster theme="dark" position="bottom-right" />
      </div>
    </QueryClientProvider>
  );
}
