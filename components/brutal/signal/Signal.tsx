import Link from "next/link";
import Image from "@/components/OptimizedImage";
import Arrow from "../Arrow";
import FitText from "../FitText";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { awards, builds, films, jobs, links, me, works } from "../content";
import Television from "./Television";
import s from "./signal.module.css";

export default function Signal({ fontClass }: { fontClass: string }) {
  return (
    <div data-brutal="signal" className={`${s.page} ${fontClass}`}>
      <header className={s.hero} id="top">
        <nav className={s.top} aria-label="Sections">
          <a href="#work">Work</a>
          <Star className={s.logo} />
          <a href="#contact">Contact</a>
        </nav>

        <div className={s.set}>
          <Television />
        </div>

        <p className={s.thesis}>
          <span>AI and software engineer who builds things</span>
          <span>people actually use. ITB, class of 2027</span>
        </p>

        <a className={s.handle} href={links[2].href} target="_blank" rel="noopener noreferrer">
          @arqilasp
        </a>
      </header>

      <main>
        <section id="work" className={s.section}>
          <h2 className={s.title}>Six things on air</h2>
          <ul className={s.wall}>
            {works.map((work, index) => (
              <li key={work.slug}>
                <Link href={`/works/${work.slug}`} className={s.unit}>
                  <span className={s.box}>
                    <span className={s.recess}>
                      <span className={s.screen}>
                        <Image
                          src={work.image.src}
                          alt=""
                          width={work.image.width}
                          height={work.image.height}
                          sizes="(max-width: 799px) 46vw, 30vw"
                          style={{ objectPosition: work.image.position, aspectRatio: "auto" }}
                        />
                        <span className={s.number}>CH {String(index + 1).padStart(3, "0")}</span>
                      </span>
                    </span>
                    <span className={s.strip}>
                      <i />
                      <i />
                      <i />
                    </span>
                  </span>
                  <span className={s.unitName}>{work.short}</span>
                  <span className={s.unitWhat}>{work.what}</span>
                  <span className={s.unitRole}>{work.proof ?? work.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* The rest reads like the end of a film: who did what, centred on one gap. */}
        <section className={s.section} aria-label="Credits">
          <h2 className={s.title}>Credits</h2>

          <div className={s.credits}>
            <h3>Currently</h3>
            <dl>
              {jobs
                .filter((job) => job.now)
                .map((job) => (
                  <div key={job.at}>
                    <dt>{job.role}</dt>
                    <dd>{job.at}</dd>
                  </div>
                ))}
            </dl>

            <h3>Before</h3>
            <dl>
              {jobs
                .filter((job) => !job.now)
                .map((job) => (
                  <div key={job.at}>
                    <dt>{job.role}</dt>
                    <dd>
                      {job.at} <small>{job.to.slice(-4)}</small>
                    </dd>
                  </div>
                ))}
            </dl>

            <h3>Awards</h3>
            <dl>
              {awards.map((award) => (
                <div key={award.event}>
                  <dt>{award.place}</dt>
                  <dd>
                    {award.event} <small>{award.year}</small>
                  </dd>
                </div>
              ))}
            </dl>

            <h3>Also built</h3>
            <dl>
              {builds.map((build) => (
                <div key={build.name}>
                  <dt>{build.tag}</dt>
                  <dd>
                    <a href={build.href} target="_blank" rel="noopener noreferrer">
                      {build.name} <Arrow />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>

            <h3>Five stars on Letterboxd</h3>
            <ul className={s.films}>
              {films.map((film) => (
                <li key={film.src}>
                  <Image src={film.src} alt={film.title} width={400} height={600} sizes="(max-width: 799px) 30vw, 150px" />
                </li>
              ))}
            </ul>

            <a className={s.resume} href={me.resume} target="_blank" rel="noopener noreferrer">
              Full resume <Arrow />
            </a>
          </div>
        </section>
      </main>

      <footer id="contact" className={s.contact}>
        <a href={`mailto:${me.email}`} className={s.email} aria-label={`Email ${me.email}`}>
          <FitText em={10.2}>{me.email}</FitText>
        </a>
        <ul className={s.links}>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>

      <VersionSwitch current="2" />
    </div>
  );
}
