import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import { projectThemes, type ProjectLogo, type ProjectSlug } from "@/lib/project-themes";
import Story from "./Story";
import type { Story as StoryData } from "./story-data";
import s from "./ProjectPage.module.css";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: ProjectSlug;
  title: string;
  /** Below 1 for long titles so they stay on one or two lines. */
  titleScale?: number;
  subtitle: string;
  /** One handwritten line next to the subtitle. */
  scribble?: string;
  /** Only for projects that won something. Don't repeat it in facts or stats. */
  award?: { place: string; title: string };
  facts: { label: string; value: string }[];
  links: { label: string; href: string; kind: "github" | "live" }[];
  cover: ProjectImage;
  /**
   * Up to two screens that lean on the cover. `note` is a handwritten caption.
   * `clipPath` is for a picture that is already a cut-out mockup.
   * `cutout` is for a picture that already has its own shape and tilt, with
   * see-through corners: it gets a sticker edge instead of a square frame.
   */
  shots?: (ProjectImage & { note?: string; clipPath?: string; cutout?: boolean })[];
  /** More real screens, shown on a strip of film. Keep them the same shape. `note` is printed under the frame. */
  gallery?: (ProjectImage & { note?: string })[];
  /** One long screenshot of the whole site, from /public/pages, shown in a window that scrolls. */
  fullPage?: ProjectImage;
  /** Real numbers only. */
  stats?: { value: string; label: string }[];
  /** `heading` defaults to "The problem". */
  problem: { heading?: string; highlight?: string; paragraphs: string[] };
  /** The product told as a short journey, four to six steps. */
  steps?: { heading: string; aside?: string; items: { title: string; text: string }[] };
  built: { roles: string[]; items: string[] };
  /** Extra chapters a project needs, like a video or a gallery. */
  extras?: { heading: string; aside?: string; content: ReactNode }[];
  stack: { name: string; icon: ReactNode }[];
  stackAside?: string;
  next: { slug: ProjectSlug; title: string; image: ProjectImage };
};

/** A logo for the "Built with" stickers, from an image in /public. */
export function StackImage({ src }: { src: string }) {
  return <Image src={src} alt="" width={64} height={64} sizes="32px" />;
}

const BURST = Array.from({ length: 36 }, (_, i) => {
  const radius = i % 2 ? 100 : 114;
  const angle = (i / 36) * Math.PI * 2;
  return `${(Math.cos(angle) * radius).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`;
}).join(" ");

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15L15 5M7 5h8v8" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h14M11 4l6 6-6 6" />
    </svg>
  );
}

export default function ProjectPage({ project }: { project: Project }) {
  const theme = projectThemes[project.slug];
  const nextTheme = projectThemes[project.next.slug];
  const logo: ProjectLogo = theme.logo;
  const nextLogo: ProjectLogo = nextTheme.logo;
  const shots = project.shots ?? [];
  const stats = project.stats ?? [];

  const live = project.links.find((link) => link.kind === "live");
  const story: StoryData = {
    problem: { ...project.problem, heading: project.problem.heading ?? "The problem" },
    steps: project.steps,
    gallery: project.gallery ?? [],
    fullPage: project.fullPage
      ? { ...project.fullPage, address: live ? new URL(live.href).host : project.title }
      : undefined,
    built: project.built.items,
    extras: project.extras ?? [],
    stack: project.stack,
    stackAside: project.stackAside,
  };

  const vars = {
    "--accent": theme.accent,
    "--ink": theme.ink,
    "--body": theme.body,
    "--paper": theme.paper,
    "--line": theme.line,
    "--mark": theme.mark,
    "--title-scale": project.titleScale ?? 1,
  } as CSSProperties;

  return (
    <article
      className={s.page}
      style={vars}
      data-texture={theme.texture}
    >
      <div className={s.inner}>
        <header className={s.head}>
          <span className={s.logo} data-plate={logo.plate}>
            <Image
              src={logo.src}
              alt={`${project.title} logo`}
              width={logo.width}
              height={logo.height}
              sizes="160px"
            />
          </span>
          <h1 className={s.title}>{project.title}</h1>
          <p className={s.sub}>{project.subtitle}</p>
          {project.scribble ? (
            <p className={`font-caveat ${s.scribble}`}>{project.scribble}</p>
          ) : null}
          {project.award ? (
            <p className={s.rosette}>
              <span className={s.tail} aria-hidden="true" />
              <span className={s.tail} aria-hidden="true" />
              <svg viewBox="-115 -115 230 230" aria-hidden="true">
                <polygon points={BURST} />
                <circle r="84" />
              </svg>
              <span className={s.rosetteText}>
                <b>{project.award.place}</b>
                <span>{project.award.title}</span>
              </span>
            </p>
          ) : null}
        </header>

        <div className={s.ticketWrap}>
          <div className={s.ticket} data-stub={project.links.length ? true : undefined}>
            <div className={s.ticketMain}>
              <dl>
                {project.facts.map((fact) => (
                  <div key={fact.label} className={s.fact}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {project.links.length ? (
              <div className={s.stub}>
                <div className={s.links}>
                  {project.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={s.button}
                      data-kind={link.kind}
                    >
                      {link.kind === "github" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src="/github-white.svg" alt="" width={20} height={20} />
                      ) : null}
                      {link.label}
                      <Arrow />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className={s.collage} data-shots={shots.length}>
          <figure className={s.cover}>
            <span className={s.tape} aria-hidden="true" />
            <span className={s.tape} aria-hidden="true" />
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              priority
              sizes="(max-width: 1280px) 88vw, 1080px"
            />
          </figure>
          {shots.length || stats.length ? (
            <div className={s.under}>
              {shots.map((shot) => (
                <figure
                  key={shot.src}
                  className={s.shot}
                  data-cutout={shot.cutout ? "own" : shot.clipPath ? true : undefined}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(max-width: 699px) 44vw, 340px"
                    style={shot.clipPath ? { clipPath: shot.clipPath } : undefined}
                  />
                  {shot.note ? (
                    <figcaption className="font-caveat">{shot.note}</figcaption>
                  ) : null}
                </figure>
              ))}
              {stats.length ? (
                <ul className={s.stats}>
                  {stats.map((stat) => (
                    <li key={stat.label}>
                      <b>{stat.value}</b>
                      {stat.label}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>

        <Story story={story} />

        <Link
          href={`/works/${project.next.slug}`}
          className={s.next}
          style={
            {
              "--next-from": nextTheme.bg[0],
              "--next-to": nextTheme.bg[1],
              "--next-ink": nextTheme.ink,
              "--next-accent": nextTheme.accent,
            } as CSSProperties
          }
        >
          <span className={s.nextLogo} data-plate={nextLogo.plate}>
            <Image
              src={nextLogo.src}
              alt=""
              width={nextLogo.width}
              height={nextLogo.height}
              sizes="96px"
            />
          </span>
          <span className={`font-caveat ${s.nextLabel}`}>next up</span>
          <strong>{project.next.title}</strong>
          <span className={s.nextGo}>
            Turn the page
            <ArrowRight />
          </span>
          <Image
            src={project.next.image.src}
            alt=""
            width={project.next.image.width}
            height={project.next.image.height}
            sizes="(max-width: 699px) 60vw, 360px"
          />
        </Link>
      </div>
    </article>
  );
}
