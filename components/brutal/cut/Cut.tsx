import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import VersionSwitch from "../VersionSwitch";
import { STAR, awards, builds, jobs, links, me, photos, works } from "../content";
import { cut } from "../kit/Burst";
import SongButton from "../kit/SongButton";
import k from "../kit/kit.module.css";
import s from "./cut.module.css";

// The shapes cut out of the sheet, as pictures a CSS mask can use.
const shape = (viewBox: string, path: string, turn = 0) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${viewBox}'><path transform='rotate(${turn} 50 50)' d='${path}'/></svg>`)}")`;
const star = shape("-6 -8 112 112", STAR, -12);
const burst = shape("0 0 100 100", cut(11, 0.32, 9), 6);
const block = "linear-gradient(#000, #000)";

/**
 * One layer of the page: a photo that stays put, and a flat sheet in front
 * with a shape cut out of it. As you scroll, the hole slides over the photo.
 */
function Layer({
  src,
  width,
  height,
  alt = "",
  position,
  hole,
  at,
  size,
  tone,
  className,
  priority,
  children,
}: {
  src: string;
  width: number;
  height: number;
  alt?: string;
  position?: string;
  hole: string;
  at: string;
  size: string;
  tone?: "ink";
  className?: string;
  priority?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`${s.layer} ${className ?? ""}`} data-tone={tone} style={{ "--hole": hole, "--at": at, "--size": size } as CSSProperties}>
      <div className={s.behind}>
        <Image src={src} alt={alt} width={width} height={height} sizes="100vw" priority={priority} className={`${k.cover} ${k.bw}`} style={{ aspectRatio: "auto", objectPosition: position ?? "50% 50%" }} />
      </div>
      <div className={s.sheet} aria-hidden="true" />
      <div className={s.on}>{children}</div>
    </div>
  );
}

export default function Cut() {
  return (
    <div data-brutal="cut" className={s.page}>
      <div className={k.grain} aria-hidden="true" />
      <VersionSwitch current="9" />

      <header>
        <Layer {...photos.ye} position="42% 22%" hole={star} at="62% 56%" size="min(74vw, 104svh)" className={s.hero} priority>
          <h1 className={s.name}>
            {me.first.toLowerCase()}
            <br />
            {me.middle.toLowerCase()} {me.last.toLowerCase()}
          </h1>
          <p className={s.spread}>
            <span>ai</span>
            <span>and</span>
            <span>software</span>
            <span>engineer</span>
            <span>bandung</span>
            <span>2027</span>
          </p>
        </Layer>
      </header>

      <main>
        <Layer {...photos.rays} position="50% 40%" hole={burst} at="93% 50%" size="min(40vw, 70svh)" className={s.say}>
          <p className={s.claim}>i build things people actually use.</p>
          <p className={s.small}>{me.about}</p>
        </Layer>

        <section id="work">
          {works.map((work, index) => (
            <Link key={work.slug} href={`/works/${work.slug}`} className={s.workLink}>
              <Layer
                src={work.image.src}
                width={work.image.width}
                height={work.image.height}
                position={work.image.position}
                hole={block}
                at={index % 2 ? "92% 50%" : "8% 50%"}
                size="52% 74%"
                className={`${s.work} ${index % 2 ? s.flip : ""}`}
              >
                <p className={s.small}>
                  {String(index + 1).padStart(2, "0")} / 06
                </p>
                <h2>{work.short.toLowerCase()}</h2>
                <p className={s.small}>
                  <b>{work.proof ?? work.role}</b>
                  <br />
                  {work.what}
                </p>
              </Layer>
            </Link>
          ))}
        </section>

        <Layer {...photos.crowd} position="50% 30%" hole={star} at="97% 100%" size="min(30vw, 52svh)" tone="ink" className={s.record}>
          <div>
            <h2>now</h2>
            <ul>
              {jobs.map((job) => (
                <li key={job.at} data-past={!job.now}>
                  <b>{job.at}</b>
                  <span>
                    {job.role}, {job.now ? `since ${job.from}` : `${job.from} to ${job.to}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>shelf</h2>
            <ul>
              {awards.map((award) => (
                <li key={award.event}>
                  <b>{award.place}</b>
                  <span>
                    {award.event}, {award.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>built</h2>
            <ul>
              {builds.map((build) => (
                <li key={build.name}>
                  <a href={build.href} target="_blank" rel="noreferrer">
                    <b>{build.name}</b>
                    <span>
                      {build.what} {build.result ? `${build.result}.` : ""}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Layer>
      </main>

      <footer id="contact">
        <Layer {...photos.sparklers} position="50% 34%" hole={burst} at="50% 40%" size="min(86vw, 96svh)" className={s.contact}>
          <p className={s.spread}>
            <span>say</span>
            <span>something</span>
            <span>i</span>
            <span>answer</span>
            <span>fast</span>
          </p>
          <a className={s.mail} href={`mailto:${me.email}`}>
            {me.email}
          </a>
          <p className={`${s.spread} ${s.links}`}>
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label.toLowerCase()}
              </a>
            ))}
            <a href={me.resume}>resume</a>
            <SongButton className={s.song} />
          </p>
        </Layer>
      </footer>
    </div>
  );
}
