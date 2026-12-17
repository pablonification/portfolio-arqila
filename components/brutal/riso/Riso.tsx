import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import FitText from "../FitText";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { awards, builds, jobs, links, me, photos, works, type Photo } from "../content";
import SongButton from "../kit/SongButton";
import k from "../kit/kit.module.css";
import s from "./riso.module.css";

/** A photo printed in one blue ink, as dots. `dot` is the size of the screen in pixels. */
function Half({ photo, position, sizes, dot = 7, priority }: { photo: Pick<Photo, "src" | "width" | "height"> & { alt?: string }; position?: string; sizes: string; dot?: number; priority?: boolean }) {
  return (
    <span className={s.half} style={{ "--dot": `${dot}px` } as CSSProperties}>
      <span className={s.ink}>
        <Image
          src={photo.src}
          alt={photo.alt ?? ""}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          priority={priority}
          className={k.cover}
          style={{ aspectRatio: "auto", objectPosition: position ?? "50% 50%" }}
        />
      </span>
    </span>
  );
}

export default function Riso() {
  return (
    <div data-brutal="riso" className={s.page}>
      <div className={k.grain} aria-hidden="true" />
      <VersionSwitch current="8" />

      <header className={s.hero}>
        <Half photo={photos.ye} position="40% 25%" sizes="100vw" dot={9} priority />
        <p className={s.top}>
          <span>
            {me.name}
            <br />
            {me.job}
          </span>
          <span>
            {me.city}
            <br />
            {me.school}
          </span>
          <span>
            two inks.
            <br />
            blue for the pictures, black for the words.
          </span>
        </p>
        <h1 className={s.name} aria-label={me.name}>
          <span aria-hidden="true">
            <FitText em={2.76}>{me.first}</FitText>
          </span>
        </h1>
      </header>

      <main>
        <section className={s.say}>
          <p className={s.claim}>
            I build things people actually <em>use.</em>
          </p>
          <div className={s.notes}>
            <p>{me.about}</p>
            <p>
              <a href={`mailto:${me.email}`}>{me.email}</a>
              <br />
              <a href={me.resume}>resume, pdf</a>
            </p>
          </div>
        </section>

        <section className={s.works} id="work">
          {works.map((work, index) => (
            <Link key={work.slug} href={`/works/${work.slug}`} className={s.band}>
              <span className={s.plate}>
                <Half photo={{ ...work.image }} position={work.image.position} sizes="(max-width: 760px) 100vw, 62vw" dot={5} />
              </span>
              <span className={s.bandName}>{work.short}</span>
              <span className={s.bandNote}>
                <span>{String(index + 1).padStart(2, "0")} / 06</span>
                <b>{work.proof ?? work.role}</b>
                <span>{work.what}</span>
              </span>
            </Link>
          ))}
        </section>

        <section className={s.record} id="record">
          <div>
            <h2>Now</h2>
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
            <h2>Shelf</h2>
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
            <h2>Built</h2>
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
        </section>

        <section className={s.sheet} id="off">
          <Half photo={photos.crowd} position="50% 24%" sizes="(max-width: 760px) 100vw, 34vw" dot={6} />
          <Half photo={photos.rays} position="50% 40%" sizes="(max-width: 760px) 50vw, 34vw" dot={8} />
          <Half photo={photos.singapore} position="50% 55%" sizes="(max-width: 760px) 50vw, 34vw" dot={6} />
          <p className={s.sheetWord} aria-hidden="true">
            Off the clock
          </p>
        </section>
      </main>

      <footer className={s.contact} id="contact">
        <a className={s.mail} href={`mailto:${me.email}`} aria-label={`Email ${me.email}`}>
          <FitText em={8.93}>{me.email}</FitText>
        </a>
        <p className={s.links}>
          {links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label.toLowerCase()}
            </a>
          ))}
          <SongButton className={s.song} />
        </p>
      </footer>
    </div>
  );
}
