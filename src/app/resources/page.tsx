import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo";
import { LatestGuides } from "@/components/resources/latest-guides";
import { Newsletter } from "@/components/resources/newsletter";
import { ResourcesHero } from "@/components/resources/resources-hero";

const description =
  "Plain-language guides on how much custom software costs in Nigeria, how long apps take to build and what to build first, from a team that ships them.";

export const metadata: Metadata = {
  title: "Software Cost and Planning Guides for Founders",
  description,
  alternates: { canonical: "/resources" },
  openGraph: pageOpenGraph(
    "Software Cost and Planning Guides for Founders",
    description,
    "/resources",
  ),
};

export default function ResourcesPage() {
  return (
    <>
      <ResourcesHero />
      <LatestGuides />
      <Newsletter />
    </>
  );
}
