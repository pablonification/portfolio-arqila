import type { Metadata } from "next";
import { works } from "@/components/brutal/content";

/**
 * What a shared link to a project shows. Both designs use the same card, so a
 * preview does not depend on which one was drawn for whoever fetched the link.
 * The pictures come from scripts/share-cards.mjs.
 */
export function shareCard(slug: string): Pick<Metadata, "openGraph" | "twitter"> {
  const project = works.find((work) => work.slug === slug)!;
  const title = project.name;
  const description = project.what;
  const image = { url: `/share/${slug}.png`, width: 1200, height: 630, alt: `${title}. ${description}` };
  return {
    openGraph: { type: "website", locale: "en_US", siteName: "Arqila Surya Putra", url: `/works/${slug}`, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
