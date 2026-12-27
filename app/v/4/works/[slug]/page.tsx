import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CasePage from "@/components/brutal/detail/CasePage";
import { cases, order, work } from "@/components/brutal/detail/cases";
import { shareCard } from "@/lib/share-card";

type Props = { params: { slug: string } };

// Only the six slugs exist. Anything else answers 404 before a page is rendered.
export const dynamicParams = false;

export function generateStaticParams() {
  return order.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = cases[params.slug];
  if (!project) notFound();
  return {
    title: `${project.name}, case study`,
    description: `${work(project.slug).what} ${project.role}, ${project.when}.`,
    // Visitors given the new version see this page at /works/<slug>. Search engines are pointed there.
    alternates: { canonical: `/works/${project.slug}` },
    robots: { index: true, follow: true },
    ...shareCard(project.slug),
  };
}

export default function Page({ params }: Props) {
  const project = cases[params.slug];
  if (!project) notFound();
  return <CasePage project={project} />;
}
