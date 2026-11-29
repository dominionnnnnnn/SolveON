import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Open Graph block for a page. A page-level `openGraph` replaces the root one
 * (Next merges metadata shallowly), so siteName / locale / type are repeated here.
 */
export function pageOpenGraph(
  title: string,
  description: string,
  path: string,
): NonNullable<Metadata["openGraph"]> {
  return { type: "website", siteName: site.name, locale: "en_NG", title, description, url: path };
}
