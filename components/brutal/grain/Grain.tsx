import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import FitText from "../FitText";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { awards, builds, films, jobs, links, me, photos, stack, works, type Photo } from "../content";
import Burst from "../kit/Burst";
import Filters from "../kit/Filters";
import k from "../kit/kit.module.css";
import Tape from "./Tape";
import s from "./grain.module.css";

// The same portrait three times, closer each time. Each cut is a tighter crop of one photo.
const cuts: { zoom: number; at: string; shift: string; rough: number }[] = [
  { zoom: 2.3, at: "40% 28%", shift: "4%", rough: 0.75 },
  { zoom: 1.55, at: "43% 27%", shift: "-14%", rough: 0.6 },
  { zoom: 1.3, at: "43% 33%", shift: "11%", rough: 0.45 },
];

const reel: { photo: Photo; position: string }[] = [
  { photo: photos.singapore, position: "50% 55%" },
  { photo: photos.rays, position: "50% 40%" },
  { photo: photos.crowd, position: "50% 30%" },
  { photo: photos.park, position: "50% 28%" },
  { photo: photos.sparklers, position: "50% 35%" },
];

export default function Grain() {
  return (
    <div data-brutal="grain" className={s.page}>
      <Filters />
      <VersionSwitch current="6" />

      <header className={s.hero}>
        <div className={s.side}>
          <h1>{me.name}</h1>
          <p>
            {me.job}
            <br />
            {me.city}
            <br />
            {me.school}
          </p>
          <p>{me.about}</p>
          <nav className={s.nav} aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#awards">Awards</a>
            <a href="#stack">Tech stack</a>
            <a href="#contact">Contact</a>
            <a href={me.resume}>Resume</a>
          </nav>
        </div>
        <div className={s.cuts}>
          {cuts.map((cut, index) => (
            <div key={index} className={s.cut} style={{ "--rough": `${cut.rough}px` } as CSSProperties}>
              <div className={s.dither}>
                <Image
                  src={photos.ye.src}
                  alt={index === 0 ? photos.ye.alt : ""}
                  width={photos.ye.width}
                  height={photos.ye.height}
                  priority
                  sizes="(max-width: 760px) 200vw, 160vw"
                  className={k.cover}
                  style={{ aspectRatio: "auto", objectPosition: cut.at, transformOrigin: cut.at, scale: String(cut.zoom), translate: cut.shift }}
                />
              </div>
            </div>
          ))}
          <p className={s.heroWord} aria-hidden="true">
            {me.first}
          </p>
        </div>
      </header>

      <main>
        <section className={s.works} id="work">
          <div className={s.work}>
            <h2 className={s.code}>Selected work</h2>
            <p>Six projects, 2024 to 2026. Each opens a case study.</p>
          </div>
          {works.map((work, index) => (
            <Link key={work.slug} href={`/works/${work.slug}`} className={s.work}>
              <div className={s.side}>
                <p className={s.code}>{String(index + 1).padStart(2, "0")} / 06</p>
                <h3>{work.name}</h3>
                <p>{work.what}</p>
                <p>
                  {work.role}
                  {work.proof ? (
                    <>
                      <br />
                      <b>{work.proof}</b>
                    </>
                  ) : null}
                </p>
              </div>
              <div className={s.strip} data-dark={work.slug === "meddocs-wjc"} style={{ "--rough": "0.5px" } as CSSProperties}>
                <div className={s.dither}>
                  <Image
                    src={work.image.src}
                    alt=""
                    width={work.image.width}
                    height={work.image.height}
                    sizes="(max-width: 760px) 100vw, 80vw"
                    className={k.cover}
                    style={{ aspectRatio: "auto", objectPosition: work.image.position ?? "50% 50%" }}
                  />
                </div>
                <span className={s.stripName} aria-hidden="true">
                  {work.short}
                </span>
              </div>
            </Link>
          ))}
        </section>

        <section className={s.record}>
          <div id="experience">
            <h2 className={s.code}>Experience</h2>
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
          <div id="awards">
            <h2 className={s.code}>Awards</h2>
            <ul>
              {awards.map((award) => (
                <li key={award.event}>
                  <b>
                    <Star className={s.tick} /> {award.place}
                  </b>
                  <span>
                    {award.event}, {award.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={s.code}>Competition projects</h2>
            <ul>
              {builds.map((build) => (
                <li key={build.name}>
                  <a href={build.href} target="_blank" rel="noreferrer">
                    <b>{build.name}</b>
                    <span>
                      {build.what} {build.result ? build.result + "." : ""}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <h2 className={s.code}>Favourite films</h2>
            <p className={s.films}>{films.map((film) => film.title).join(", ")}.</p>
          </div>
        </section>

        <section className={s.stack} id="stack">
          <h2 className={s.code}>Tech stack</h2>
          <dl>
            {stack.map((set) => (
              <div key={set.group}>
                <dt>{set.group}</dt>
                <dd>{set.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.reel} id="off">
          {reel.map(({ photo, position }, index) => (
            <figure key={photo.src} className={s.frame} style={{ "--rough": `${0.45 + (index % 3) * 0.15}px` } as CSSProperties}>
              <div className={s.dither}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 760px) 50vw, 20vw"
                  className={k.cover}
                  style={{ aspectRatio: "auto", objectPosition: position }}
                />
              </div>
            </figure>
          ))}
          <Burst className={s.reelBurst} seed={12} points={8} inner={0.22} />
          <Tape />
        </section>
      </main>

      <footer className={s.contact} id="contact">
        <div className={s.side}>
          <h2 className={s.code}>Contact</h2>
          <p>
            Email is the fastest way to reach me.
            <br />
            <a href={me.resume}>Resume, PDF</a>
          </p>
          <p>
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </p>
        </div>
        <a className={s.mail} href={`mailto:${me.email}`} aria-label={`Email ${me.email}`}>
          <FitText em={8.93}>
            {me.email}
          </FitText>
        </a>
      </footer>
    </div>
  );
}
