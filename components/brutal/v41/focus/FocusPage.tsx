import FitText from "../FitText";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { awards, builds, films, jobs, links, me, photos, stack } from "../content";
import Fill from "../kit/Fill";
import Filters from "../kit/Filters";
import Focus from "../kit/Focus";
import k from "../kit/kit.module.css";
import Bar from "./Bar";
import Halftone from "./Halftone";
import Meter from "./Meter";
import NowPlaying from "./NowPlaying";
import Play from "./Play";
import WorkFocus from "./WorkFocus";
import s from "./focus.module.css";

const now = jobs.filter((job) => job.now);
const before = jobs.filter((job) => !job.now);

export default function FocusPage() {
  return (
    <div data-brutal="focus" className={s.page} id="top">
      <Filters />
      <div className={`${k.grain} ${s.grain}`} aria-hidden="true" />
      <VersionSwitch current="4.1" />
      <NowPlaying />
      <Bar />

      <header className={s.hero} data-ground="blue">
        <h1 className={s.name} aria-label={me.name}>
          <Fill className={s.nameBox} max={1.9}>
            <span className={s.wide} aria-hidden="true">
              <FitText em={2.76}>
                <Focus>ARQILA</Focus>
              </FitText>
            </span>
            <span className={s.tall} aria-hidden="true">
              <FitText em={2.76}>
                <Focus>ARQILA</Focus>
              </FitText>
              <FitText em={2.38}>
                <Focus drift={1.6}>SURYA</Focus>
              </FitText>
              <FitText em={2.45}>
                <Focus drift={3.2}>PUTRA</Focus>
              </FitText>
            </span>
          </Fill>
        </h1>
        <Halftone photo={photos.ye} className={s.portrait} priority sizes="(max-width: 760px) 76vw, 46vw" at="44% 14%" zoom={1.3} fade={[0.36, 0.2]} />
        <div className={`${s.spread} ${s.heroFoot}`}>
          <span>{me.job}</span>
          <span>{me.city}</span>
          <span>{me.school}</span>
          <Play className={s.heroPlay} />
        </div>
      </header>

      <main>
        <section className={s.statement} data-ground="paper">
          <h2 className={s.claim} aria-label={me.line}>
            <span className={s.wide} aria-hidden="true">
              <FitText em={8.35}>
                <Focus drift={0.8}>I build things people</Focus>
              </FitText>
              <FitText em={5.5}>
                <Focus drift={2.4}>actually use.</Focus>
              </FitText>
            </span>
            <span className={s.tall} aria-hidden="true">
              <FitText em={5.31}>
                <Focus drift={0.8}>I build things</Focus>
              </FitText>
              <FitText em={2.82}>
                <Focus drift={1.6}>people</Focus>
              </FitText>
              <FitText em={3.68}>
                <Focus drift={2.4}>actually</Focus>
              </FitText>
              <FitText em={1.62}>
                <Focus drift={3.2}>use.</Focus>
              </FitText>
            </span>
          </h2>
          {/* A second portrait, in black ink, with the line printed over the top of it in blue. */}
          <Halftone black photo={photos.singapore} className={s.face} sizes="(max-width: 760px) 80vw, 38vw" at="50% 25%" tone={[0.6, 0, 0, 0]} fade={[0, 0]} />
          <div className={s.notes}>
            <p className={s.lede}>{me.about}</p>
            <div className={s.facts}>
              <p>
                {me.job}. {me.school}. Based in {me.city}.
              </p>
              <p>
                <a href={`mailto:${me.email}`}>{me.email}</a>
                <br />
                <a href={me.resume}>resume, pdf</a>
              </p>
            </div>
          </div>
        </section>

        <section className={s.workSection} id="work" data-ground="blue">
          <div className={`${s.spread} ${s.head}`}>
            <h2>Selected work</h2>
            <span>Six projects, 2024 to 2026. Each opens a case study.</span>
          </div>
          <WorkFocus />
          <Star className={s.seamStar} />
        </section>

        <section className={s.record} data-ground="paper">
          {/* The other half of the star the blue section ends on. */}
          <Star className={s.seamStar} />
          <div id="experience">
            <h2 className={s.title}>Experience</h2>
            <h3 className={s.when}>Now</h3>
            <ul className={s.acts}>
              {now.map((job) => (
                <li key={job.at}>
                  <b>{job.at}</b>
                  <p>
                    {job.role}
                    <i>since {job.from}</i>
                  </p>
                </li>
              ))}
            </ul>
            <h3 className={s.when}>Before</h3>
            <ul className={`${s.acts} ${s.past}`}>
              {before.map((job) => (
                <li key={job.at}>
                  <b>{job.at}</b>
                  <p>
                    {job.role}
                    <i>
                      {job.from} to {job.to}
                    </i>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div id="awards">
            <h2 className={s.title}>Awards</h2>
            <ul className={s.wins}>
              {awards.map((award) => (
                <li key={award.event}>
                  <Star className={s.mark} />
                  <b>{award.place}</b>
                  <i>{award.year}</i>
                  <span>
                    {award.event}, {award.by}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.also}>
            <h2 className={s.title}>Competition projects</h2>
            <p className={s.alsoHead}>Built for hackathons. Each one links to its code.</p>
            <ul>
              {builds.map((build) => (
                <li key={build.name}>
                  <a href={build.href} target="_blank" rel="noreferrer">
                    <b>{build.name}</b>
                    <span>{build.what}</span>
                    {build.result ? <i>{build.result}</i> : <i>{build.year}</i>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.stack} id="stack">
            <h2 className={s.title}>Tech stack</h2>
            {/* Set like the credits at the foot of a film poster: small labels, tall names. */}
            <dl className={s.billing}>
              {stack.map((set) => (
                <div key={set.group}>
                  <dt>{set.group}</dt>
                  {set.items.map((item) => (
                    <dd key={item}>{item}</dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={s.off} id="off" data-ground="ink">
          <div className={`${s.spread} ${s.head}`}>
            <h2>Outside work</h2>
            <span>Music, films and making posters.</span>
          </div>
          {/* Three photos of lights in the dark, each printed on a different screen and butted together. */}
          <div className={s.wall}>
            <Halftone light photo={photos.crowd} sizes="(max-width: 760px) 100vw, 46vw" at="50% 30%" tone={[0.02, 0.5, 0, 0]} fade={[0, 0]} />
            <Halftone light photo={photos.sparklers} sizes="(max-width: 760px) 50vw, 24vw" at="50% 30%" tone={[0.06, 0.72, 0, 0]} fade={[0, 0]} />
            <Halftone light photo={photos.rays} sizes="(max-width: 760px) 50vw, 30vw" at="50% 40%" tone={[0.12, 0.86, 0, 0]} fade={[0, 0]} />
          </div>
          <div className={s.offFoot}>
            <Play big className={s.song} />
            <div className={s.offNotes}>
              <p>These are from the Ye show at Gelora Bung Karno, 24 October 2026.</p>
              <p>Five stars on Letterboxd: {films.map((film) => film.title).join(", ")}.</p>
            </div>
          </div>
          {/* A dotted rule that turns into the song's levels while it plays. */}
          <Meter className={s.levels} dots={56} />
        </section>
      </main>

      <footer className={s.contact} id="contact" data-ground="blue">
        <div className={`${s.spread} ${s.head}`}>
          <h2>Contact</h2>
          <span>Email is the fastest way to reach me.</span>
        </div>
        <Halftone photo={photos.park} className={s.figure} sizes="(max-width: 760px) 74vw, 36vw" at="50% 100%" zoom={1.16} tone={[0.1, 0.42, 0.38, 0.08]} fade={[0.22, 0.06]} />
        <p className={s.links}>
          {links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
          <a href={me.resume}>Resume</a>
        </p>
        <a className={s.mail} href={`mailto:${me.email}`} aria-label={`Email ${me.email}`}>
          <Fill max={1.5} className={s.mailBox}>
            <FitText em={8.72}>
              <Focus>{me.email}</Focus>
            </FitText>
          </Fill>
        </a>
      </footer>
    </div>
  );
}
