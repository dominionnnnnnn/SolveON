import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo";
import {
  Engagements,
  HowPricingWorks,
  InEveryPhase,
  PricingCta,
  PricingFaq,
  PricingHero,
} from "@/components/pricing/pricing-sections";

const description =
  "Custom software development pricing in Nigeria. Get a written scope, timeline and fixed-price quote after a short discovery call, with design, QA and handover included.";

export const metadata: Metadata = {
  title: "Software Development Pricing: Fixed-Price Quotes",
  description,
  alternates: { canonical: "/pricing" },
  openGraph: pageOpenGraph(
    "Software Development Pricing: Fixed-Price Quotes",
    description,
    "/pricing",
  ),
};

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <Engagements />
      <InEveryPhase />
      <HowPricingWorks />
      <PricingFaq />
      <PricingCta />
    </>
  );
}
