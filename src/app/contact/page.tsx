import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo";
import { ContactFaq, ContactMain } from "@/components/contact/contact-sections";

const description =
  "Tell us what you're building. A few lines is enough to start. Free 30-minute discovery call with a Nigerian web and mobile app development team.";

export const metadata: Metadata = {
  title: "Contact a Software Development Studio in Nigeria",
  description,
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph(
    "Contact a Software Development Studio in Nigeria",
    description,
    "/contact",
  ),
};

export default function ContactPage() {
  return (
    <>
      <ContactMain />
      <ContactFaq />
    </>
  );
}
