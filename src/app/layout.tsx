import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { founders } from "@/lib/content";
import { site } from "@/lib/site";
import "./globals.css";

// Both fonts are self-hosted copies of the Google Fonts files the design used
// (via Fontsource), so text measures exactly as in the design. No request to Google.
const geist = localFont({
  src: "../fonts/Geist-latin-variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const jakarta = localFont({
  src: "../fonts/PlusJakartaSans-latin-variable.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Software built around what you actually need`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_NG",
    url: "/",
    title: `${site.name} | Software built around what you actually need`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Organization structured data for search engines.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  description: site.description,
  areaServed: "Worldwide",
  logo: `${site.url}/brand/solveon-icon-512.png`,
  email: site.email,
  address: { "@type": "PostalAddress", addressCountry: "NG" },
  // Real founders only (placeholders in [brackets] are skipped)
  founder: founders
    .filter((f) => !f.name.startsWith("["))
    .map((f) => ({
      "@type": "Person",
      name: f.name,
      // Skip a role that's still a [placeholder]
      ...(f.focus.startsWith("[") ? {} : { jobTitle: f.focus }),
      // Profile pages only (the email isn't a profile)
      sameAs: [f.links?.portfolio, f.links?.github, f.links?.linkedin].filter(Boolean),
    })),
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en-NG",
  publisher: { "@id": `${site.url}/#organization` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${jakarta.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-green focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
