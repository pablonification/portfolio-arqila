import Image from "@/components/OptimizedImage";
import Arrow from "../Arrow";
import FitText from "../FitText";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { awards, builds, films, jobs, links, me, photos } from "../content";
import PlayLine from "./PlayLine";
import WorkIndex from "./WorkIndex";
import s from "./paper.module.css";

const sheet = [photos.singapore, photos.park, photos.rays, photos.crowd, photos.sparklers, photos.poster];

export default function Paper({ fontClass }: { fontClass: string }) {
  return (
    <div data-brutal="paper" className={`${s.page} ${fontClass}`}>
      <header className={s.hero} id="top">
        <Star className={s.bigStar} />

        <div className={s.topRow}>
          <Star className={s.corner} />
          <nav className={s.nav} aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#record">Record</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <Star className={s.corner} />
        </div>

        <div className={s.lockup}>
          <p className={s.says}>{me.line}</p>
          <h1 className={s.name} aria-label={me.name}>
            <FitText em={3.88}>{me.first}</FitText>
            <FitText em={3.52}>{me.middle}</FitText>
            <FitText em={3.57}>{me.last}</FitText>
          </h1>
        </div>

        <div className={s.portrait}>
          <Image
            src={photos.ye.src}
            alt={photos.ye.alt}
            width={photos.ye.width}
            height={photos.ye.height}
            priority
            sizes="(max-width: 799px) 72vw, 36vw"
          />
        </div>

        <div className={s.bottomRow}>
          <Star className={s.corner} />
          <p className={s.caption}>
            {me.job}
            <br />
            {me.school}. {me.city}
          </p>
          <Star className={s.corner} />
        </div>

        <div className={s.bar} aria-hidden="true" />
      </header>

      <main>
        <section id="work" className={s.section}>
          <div className={s.head}>
            <h2>Work</h2>
            <span>06</span>
          </div>
          <WorkIndex />
          <ul className={s.builds} aria-label="Built for competitions">
            {builds.map((build) => (
              <li key={build.name}>
                <a href={build.href} target="_blank" rel="noopener noreferrer">
                  <span>{build.year}</span>
                  <b>
                    {build.name} <Arrow />
                  </b>
                  <span>{build.what}</span>
                  {build.result && <span className={s.result}>{build.result}</span>}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="record" className={s.section}>
          <div className={s.split}>
            <div>
              <div className={s.head}>
                <h2>Awards</h2>
                <span>07</span>
              </div>
              <ul className={s.ledger}>
                {awards.map((award, index) => (
                  <li key={award.event} className={s.award}>
                    <span className={s.when}>{award.year}</span>
                    <span className={s.what}>
                      <b>
                        {index === 0 && <Star className={s.mark} />}
                        {award.place}
                      </b>
                      {award.event}
                    </span>
                    <span className={s.by}>{award.by}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div id="experience">
              <div className={s.head}>
                <h2>Experience</h2>
                <a href={me.resume} target="_blank" rel="noopener noreferrer" className={s.out}>
                  Resume <Arrow />
                </a>
              </div>
              <ul className={s.ledger}>
                {jobs.map((job) => (
                  <li key={job.at + job.from} className={s.job}>
                    <span className={s.when}>
                      {job.from}
                      <br />
                      to {job.now ? <b className={s.now}>now</b> : job.to}
                    </span>
                    <span className={s.role}>{job.role}</span>
                    <span className={s.at}>{job.at}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="about" className={s.section}>
          <div className={s.head}>
            <h2>About</h2>
            <span>{me.city}</span>
          </div>
          <p className={s.statement}>{me.about}</p>

          <ul className={s.sheet} aria-label="Photos">
            {sheet.map((photo, index) => (
              <li key={photo.src} style={{ aspectRatio: `${photo.width} / ${photo.height}`, flexGrow: photo.width / photo.height }}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 799px) 33vw, 20vw"
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>

          <div className={s.split}>
            <div>
              <div className={s.head}>
                <h2>Five stars on Letterboxd</h2>
                <a href={links[3].href} target="_blank" rel="noopener noreferrer" className={s.out}>
                  Diary <Arrow />
                </a>
              </div>
              <ul className={s.films}>
                {films.map((film) => (
                  <li key={film.src}>
                    <Image src={film.src} alt={film.title} width={400} height={600} sizes="120px" />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className={s.head}>
                <h2>On repeat</h2>
                <a href={links[4].href} target="_blank" rel="noopener noreferrer" className={s.out}>
                  Spotify <Arrow />
                </a>
              </div>
              <PlayLine />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className={s.contact}>
        <a href={`mailto:${me.email}`} className={s.email} aria-label={`Email ${me.email}`}>
          <FitText em={12.09}>{me.email}</FitText>
        </a>
        <div className={s.bottomRow}>
          <Star className={s.corner} />
          <ul className={s.links}>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Star className={s.corner} />
        </div>
        <div className={s.bar} aria-hidden="true" />
      </footer>

      <VersionSwitch current="1" />
    </div>
  );
}
