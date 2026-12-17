import { Fragment } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import Arrow from "../Arrow";
import FitText from "../FitText";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { awards, builds, films, jobs, links, me, photos, works, xeroxSrc, type Photo } from "../content";
import OnSight from "./OnSight";
import s from "./live.module.css";

// Four jobs held at the same time, so the same face four times.
const bill: { photo: Photo; lines: [string, string]; position: string }[] = [
  { photo: photos.ye, lines: ["Founder", "Ganesa Space"], position: "42% 50%" },
  { photo: photos.singapore, lines: ["Head of tech", "HMIF ITB"], position: "50% 50%" },
  { photo: photos.rays, lines: ["Maintainer", "Edunex Plus"], position: "50% 50%" },
  { photo: photos.park, lines: ["Engineer intern", "Xtremax"], position: "54% 50%" },
];

const prints = [photos.poster, photos.stadium, photos.sparklers];

export default function Live({ fontClass }: { fontClass: string }) {
  return (
    <div data-brutal="live" className={`${s.page} ${fontClass}`}>
      <header className={s.hero} id="top">
        <Image
          src={photos.crowd.src}
          alt={photos.crowd.alt}
          width={photos.crowd.width}
          height={photos.crowd.height}
          priority
          sizes="100vw"
          className={s.sky}
          style={{ aspectRatio: "auto" }}
        />
        <nav className={s.nav} aria-label="Sections">
          <a href="#lineup">Line-up</a>
          <a href="#record">Record</a>
          <a href="#contact">Contact</a>
        </nav>
        <h1 className={s.name} aria-label={me.name}>
          <span className={s.wide} aria-hidden="true">
            <FitText em={5.15}>
              {me.first} {me.middle}
            </FitText>
            <FitText em={2.42}>{me.last}</FitText>
          </span>
          <span className={s.tall} aria-hidden="true">
            <FitText em={2.72}>{me.first}</FitText>
            <FitText em={2.36}>{me.middle}</FitText>
            <FitText em={2.42}>{me.last}</FitText>
          </span>
        </h1>
        <p className={s.billing}>
          {me.job} <Star className={s.star} /> Bandung <Star className={s.star} /> ITB 2027
        </p>
      </header>

      <main>
        <section className={s.red}>
          <ul className={s.slots}>
            {bill.map(({ photo, lines, position }) => (
              <li key={photo.src}>
                <span className={s.slot}>
                  {/* A plain image on purpose: this print must stay pure black and white. */}
                  <img
                    src={xeroxSrc(photo.xerox!)}
                    alt={photo.alt}
                    width={760}
                    height={Math.round((760 * photo.height) / photo.width)}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: position }}
                  />
                </span>
                <p className={s.label}>
                  {lines[0]}
                  <br />
                  {lines[1]}
                </p>
              </li>
            ))}
          </ul>

          <p className={s.typed}>{me.name} presents</p>
          <h2 className={s.sheetTitle}>
            <span className={s.spread}>
              <span>Four</span>
              <span>jobs</span>
            </span>
            <FitText em={4.38}>At once</FitText>
          </h2>
          <p className={s.dateline}>
            <span>Before</span>
            {jobs
              .filter((job) => !job.now)
              .map((job) => (
                <Fragment key={job.at}>
                  <Star className={s.star} />
                  <span>{job.at}</span>
                </Fragment>
              ))}
          </p>
          <a className={s.resume} href={me.resume} target="_blank" rel="noopener noreferrer">
            Read the resume <Arrow />
          </a>
        </section>

        <section id="lineup" className={s.night}>
          <p className={s.typed}>Built and shipped</p>
          <ul className={s.acts}>
            {works.map((work) => (
              <li key={work.slug}>
                <Link href={`/works/${work.slug}`} className={s.act}>
                  <span className={s.actName}>{work.short}</span>
                  <span className={s.thumb}>
                    <Image
                      src={work.image.src}
                      alt=""
                      width={work.image.width}
                      height={work.image.height}
                      sizes="(max-width: 799px) 30vw, 14vw"
                      style={{ objectPosition: work.image.position, aspectRatio: "auto" }}
                    />
                  </span>
                  <span className={s.tag}>{work.proof ?? work.role}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={s.typed}>Also on the bill</p>
          <ul className={s.support}>
            {builds.map((build, index) => (
              <li key={build.name}>
                {index > 0 && <Star className={s.star} />}
                <a href={build.href} target="_blank" rel="noopener noreferrer">
                  {build.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="record" className={s.red}>
          <p className={s.typed}>Seven nights it went well</p>
          <ol className={s.record}>
            {awards.map((award) => (
              <li key={award.event}>
                <span>{award.year.replace(", ", " + ")}</span>
                <Star className={s.star} />
                <span>{award.place}</span>
                <Star className={s.star} />
                <span>{award.event}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.night}>
          <OnSight />
          <ul className={s.prints}>
            {prints.map((photo) => (
              <li key={photo.src} style={{ flexGrow: photo.width / photo.height, aspectRatio: `${photo.width} / ${photo.height}` }}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 799px) 92vw, 34vw"
                />
              </li>
            ))}
          </ul>
          <p className={s.typed}>
            Five stars on{" "}
            <a href={links[3].href} target="_blank" rel="noopener noreferrer">
              Letterboxd
            </a>
          </p>
          <ul className={s.films}>
            {films.map((film) => (
              <li key={film.src}>
                <Image src={film.src} alt={film.title} width={400} height={600} sizes="(max-width: 799px) 30vw, 15vw" />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className={`${s.red} ${s.contact}`}>
        <p className={s.typed}>Bookings, questions, anything</p>
        <a href={`mailto:${me.email}`} className={s.email} aria-label={`Email ${me.email}`}>
          <FitText em={8.59}>{me.email}</FitText>
        </a>
        <p className={s.dateline}>
          {links.map((link, index) => (
            <Fragment key={link.label}>
              {index > 0 && <Star className={s.star} />}
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </Fragment>
          ))}
        </p>
      </footer>

      <span className={s.grain} aria-hidden="true" />
      <VersionSwitch current="3" />
    </div>
  );
}
