import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import FitText from "../FitText";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { awards, builds, jobs, links, me, photos, works } from "../content";
import Fill from "../kit/Fill";
import SongButton from "../kit/SongButton";
import k from "../kit/kit.module.css";
import { optimized } from "../kit/src";
import s from "./window.module.css";

/** Letters you look through: the photo only shows inside the type. */
function Pane({ children, src, at, className }: { children: ReactNode; src: string; at?: string; className?: string }) {
  const style = { "--shot": `url("${optimized(src)}")`, ...(at ? { backgroundPosition: at } : {}) } as CSSProperties;
  return (
    <span className={`${s.pane} ${className ?? ""}`} style={style}>
      {children}
    </span>
  );
}

function Spread({ words }: { words: string[] }) {
  return (
    <p className={s.spread}>
      {words.map((word, index) => (
        <span key={index}>{word}</span>
      ))}
    </p>
  );
}

export default function Window() {
  return (
    <div data-brutal="window" className={s.page}>
      <div className={k.grain} aria-hidden="true" />
      <VersionSwitch current="7" />

      <header className={s.hero}>
        <Spread words={["arqila", "surya", "putra", "ai", "and", "software", "engineer"]} />
        <h1 className={s.name} aria-label={me.name}>
          <Fill className={s.nameBox} max={1.9}>
            <span className={s.wide} aria-hidden="true">
              <FitText em={2.76}>
                <Pane src={photos.ye.src} className={s.face} at="50% 20%">
                  ARQILA
                </Pane>
              </FitText>
            </span>
            <span className={s.tall} aria-hidden="true">
              <FitText em={2.76}>
                <Pane src={photos.ye.src} className={s.face} at="38% 6%">
                  ARQILA
                </Pane>
              </FitText>
              <FitText em={2.38}>
                <Pane src={photos.ye.src} className={s.face} at="38% 40%">
                  SURYA
                </Pane>
              </FitText>
              <FitText em={2.45}>
                <Pane src={photos.ye.src} className={s.face} at="38% 76%">
                  PUTRA
                </Pane>
              </FitText>
            </span>
          </Fill>
        </h1>
        <Spread words={["bandung", "indonesia", "itb", "class", "of", "2027"]} />
      </header>

      <main>
        <section className={s.say}>
          <p className={s.claim}>
            I build things people actually <em>use.</em>
          </p>
          <div className={s.notes}>
            <p>{me.about}</p>
            <p>
              Four jobs at once: {jobs.filter((job) => job.now).map((job) => job.at).join(", ")}.
            </p>
            <p>
              <a href={`mailto:${me.email}`}>{me.email}</a>
              <br />
              <a href={me.resume}>resume, pdf</a>
            </p>
          </div>
        </section>

        <section className={s.work} id="work">
          <Spread words={["selected", "work", "look", "through", "the", "letters"]} />
          <ol>
            {works.map((work, index) => (
              <li key={work.slug}>
                <Link href={`/works/${work.slug}`} className={s.row}>
                  <span className={s.rowShot}>
                    <Image
                      src={work.image.src}
                      alt=""
                      width={work.image.width}
                      height={work.image.height}
                      sizes="100vw"
                      className={`${k.cover} ${k.bw}`}
                      style={{ aspectRatio: "auto", objectPosition: work.image.position ?? "50% 50%" }}
                    />
                  </span>
                  <Pane src={work.image.src} at={work.image.position} className={s.rowName}>
                    {work.short}
                  </Pane>
                  <span className={s.rowNote}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <b>{work.proof ?? work.role}</b>
                    <span>{work.what}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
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
      </main>

      <footer className={s.contact} id="contact">
        <Spread words={["say", "something", "i", "answer", "fast"]} />
        <a className={s.mail} href={`mailto:${me.email}`} aria-label={`Email ${me.email}`}>
          <Fill max={2.4} className={s.mailBox}>
            <FitText em={8.72}>
              <Pane src={photos.rays.src} className={s.sky} at="50% 34%">
                {me.email}
              </Pane>
            </FitText>
          </Fill>
        </a>
        <p className={`${s.spread} ${s.links}`}>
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
