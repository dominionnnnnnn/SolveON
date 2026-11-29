import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo";
import { WorkGrid } from "@/components/work/work-grid";
import { WorkCta, WorkHero } from "@/components/work/work-sections";

const description =
  "Case studies from a Nigerian software development studio: the problem, the web and mobile products we built, and what changed after launch.";

export const metadata: Metadata = {
  title: "Software Case Studies and Projects",
  description,
  alternates: { canonical: "/work" },
  openGraph: pageOpenGraph("Software Case Studies and Projects", description, "/work"),
};

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <WorkGrid />
      <WorkCta />
    </>
  );
}
