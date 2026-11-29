import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { HowWeWork, Story, Team, Values } from "@/components/about/about-sections";
import { pageOpenGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const description = `${site.name} is a small Nigeria-based software team. We take what people need, turn it into working software, and stay accountable for it after launch.`;

export const metadata: Metadata = {
  title: "About Our Nigerian Software Development Team",
  description,
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph("About Our Nigerian Software Development Team", description, "/about"),
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Story />
      <Values />
      <Team />
      <HowWeWork />
    </>
  );
}
