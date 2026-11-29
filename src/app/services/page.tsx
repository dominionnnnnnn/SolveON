import type { Metadata } from "next";
import {
  CoreServices,
  coreServices,
  Included,
  ServicesCta,
  ServicesHero,
} from "@/components/services/services-sections";
import { pageOpenGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const description =
  "Custom web app, mobile app, backend and API development, AI and WhatsApp automation, and websites for Nigerian businesses. Fixed-price phases with design, QA and handover included.";

export const metadata: Metadata = {
  title: "Software Development Services in Nigeria",
  description,
  alternates: { canonical: "/services" },
  openGraph: pageOpenGraph("Software Development Services in Nigeria", description, "/services"),
};

// Describes each service to search engines.
const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: coreServices.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      description: s.desc,
      url: `${site.url}/services#${s.id}`,
      provider: { "@type": "Organization", name: site.name, url: site.url },
      areaServed: "Worldwide",
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ServicesHero />
      <CoreServices />
      <Included />
      <ServicesCta />
    </>
  );
}
