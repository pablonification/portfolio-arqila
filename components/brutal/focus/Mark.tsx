import { marks } from "./marks";
import s from "./mark.module.css";

/**
 * The logo of a tool or a site, printed in one ink: it takes the colour of the
 * text around it. The name beside it is the label, so the picture itself is
 * hidden from screen readers. A name with no logo gets a plain square instead.
 */
export default function Mark({ name, className }: { name: string; className?: string }) {
  const mark = marks[name];
  if (!mark) return <span className={`${s.mark} ${s.blank} ${className ?? ""}`} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" className={`${s.mark} ${className ?? ""}`} aria-hidden="true" fill="currentColor">
      <path d={mark.d} />
    </svg>
  );
}

/** Where a project's own logo lives, as a one-ink picture. Built here so the image optimiser leaves the files alone. */
const logoSrc = (slug: string) => `/v4/logos/${slug}.png`;

/** How wide each project's logo is next to its height. */
const logoShape: Record<string, number> = {
  "ganesa-space": 341 / 408,
  taleka: 367 / 368,
  "8ehradioitb": 1,
  gep2025: 622 / 249,
  "meddocs-wjc": 637 / 547,
  "spakbor-hills": 545 / 292,
};

/** A project's logo as a solid one-ink mark, in the colour of the text around it. */
export function Logo({ slug, name, className }: { slug: string; name?: string; className?: string }) {
  const src = logoSrc(slug);
  return (
    <span
      className={`${s.logo} ${className ?? ""}`}
      role={name ? "img" : undefined}
      aria-label={name ? `${name} logo` : undefined}
      aria-hidden={name ? undefined : true}
      style={{ aspectRatio: logoShape[slug] ?? 1, WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` }}
    />
  );
}
