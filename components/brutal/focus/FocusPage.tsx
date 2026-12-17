import Arrow from "../Arrow";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { STAR, awards, builds, jobs, me, photos, stack } from "../content";
import Filters from "../kit/Filters";
import k from "../kit/kit.module.css";
import Bar from "./Bar";
import Halftone from "./Halftone";
import SongInks from "./SongInks";
import Player from "./Player";
import Socials from "./Socials";
import Stack from "./Stack";
import WorkFocus from "./WorkFocus";
import s from "./focus.module.css";

// Each poster line with its width in ems, measured from Hanken Grotesk Black, so it is the right size from the first paint.
const NAME = [{ text: "ARQILA", em: 3.42 }];
const NAME_TALL = [
  { text: "ARQILA", em: 3.42 },
  { text: "SURYA", em: 2.93 },
  { text: "PUTRA", em: 3 },
];
const CLAIM_WIDE = [
  { text: "I build things people", em: 10.3 },
  { text: "actually use.", em: 6.79 },
];
const CLAIM_TALL = [
  { text: "I build things", em: 6.71 },
  { text: "people", em: 3.38 },
  { text: "actually", em: 4.63 },
  { text: "use.", em: 1.96 },
];
const MAIL = [{ text: me.email, em: 10.74 }];
// How many times taller than drawn the address is pulled: about as far as the name on the cover.
const MAIL_PULL = 2;
// On a phone the address breaks at the @, so it can stay large.
const MAIL_TALL = [
  { text: me.email.split("@")[0], em: 4.51 },
  { text: `@${me.email.split("@")[1]}`, em: 6.26 },
];

// The page's five-point star, as a picture a CSS mask can use.
const STAR_SHAPE = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 97'><path d='${STAR}'/></svg>`)}")`;

const now = jobs.filter((job) => job.now);
const before = jobs.filter((job) => !job.now);

export default function FocusPage() {
  return (
    <div data-brutal="focus" className={s.page} id="top">
      <Filters />
      <div className={`${k.grain} ${s.grain}`} aria-hidden="true" />
      <VersionSwitch current="4" />
      <SongInks />
      <Bar socials={<Socials />} />

      <header className={s.hero} data-ground="blue">
        <h1 className={s.name} aria-label={me.name}>
          {/* Pulled tall to fill the cover. On a phone the full name is stacked, one word to a line. */}
          <span className={s.wide}>
            <Stack lines={NAME} stretch={3} leading={0.74} />
          </span>
          <span className={s.tall}>
            <Stack justify lines={NAME_TALL} stretch={3} leading={0.74} />
          </span>
        </h1>
        <p className={s.intro}>
          {me.job}.
          <br />
          {me.school}.
          <br />
          {me.city}.
        </p>
        <Halftone photo={photos.ye} className={s.portrait} priority sizes="(max-width: 760px) 76vw, 46vw" at="44% 14%" zoom={1.3} tone={[0.3, 0.66, 0.36, -0.34]} fade={[0.36, 0.2]} />
        <div className={`${s.spread} ${s.heroFoot}`}>
          <a href={`mailto:${me.email}`}>{me.email}</a>
          <a href={me.resume}>Resume, pdf</a>
        </div>
      </header>

      <main>
        <section className={s.statement} data-ground="paper">
          <h2 className={s.claim} aria-label={me.line}>
            <span className={s.wide}>
              <Stack justify lines={CLAIM_WIDE} leading={0.84} />
            </span>
            <span className={s.tall}>
              <Stack justify lines={CLAIM_TALL} leading={0.84} />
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
          {/* Two lists, each under its own title. Side by side on a wide screen, where the bar has one link for the pair. */}
          <div className={s.duo}>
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
              <h3 className={s.when}>Seven awards, 2024 to 2026</h3>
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
          </div>
          <div className={s.also}>
            <h2 className={s.title}>Competition projects</h2>
            <p className={s.alsoHead}>Built for hackathons. Each one opens its code on GitHub.</p>
            <ul>
              {builds.map((build) => (
                <li key={build.name}>
                  <a href={build.href} target="_blank" rel="noreferrer" aria-label={`${build.name}: code on GitHub`}>
                    <b>
                      {build.name}
                      <Arrow />
                    </b>
                    <span>{build.what}</span>
                    {build.result ? <i>{build.result}</i> : <i>{build.year}</i>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.stack} id="stack">
            <h2 className={s.title}>Tech stack</h2>
            {/* Set like the credits at the foot of a film poster: a small label, then the names with a blue dot between them. */}
            <dl className={s.billing}>
              {stack.map((set) => (
                <div key={set.group}>
                  <dt>{set.group}</dt>
                  <dd>
                    <ul>
                      {set.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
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
          <div className={`${s.spread} ${s.offNotes}`}>
            <p>These are from the Ye show at Gelora Bung Karno, 24 October 2026.</p>
          </div>
        </section>

        <Player />
      </main>

      {/* One blue sheet, laid out like the cover: a line at the top left, the address pulled tall across the middle, every other link across the bottom. */}
      <footer className={s.contact} id="contact" data-ground="blue">
        <h2 className={s.unseen}>Contact</h2>
        {/* The page's star once more, in the sheet's other ink, too big for the sheet and tipped over. The address runs across it. */}
        <div className={s.footStar} style={{ WebkitMaskImage: STAR_SHAPE, maskImage: STAR_SHAPE }} />
        <p className={s.reach}>
          <span>Email is the fastest</span> <span>way to reach me.</span>
        </p>
        <a className={s.mail} href={`mailto:${me.email}`} aria-label={`Email ${me.email}`}>
          <span className={s.wide}>
            <Stack lines={MAIL} stretch={MAIL_PULL} leading={0.92} />
          </span>
          <span className={s.tall}>
            <Stack justify lines={MAIL_TALL} stretch={MAIL_PULL} leading={0.74} />
          </span>
        </a>
        <div className={`${s.spread} ${s.links}`}>
          <Socials />
          <a href={me.resume}>
            <Arrow />
            Resume
          </a>
        </div>
      </footer>
    </div>
  );
}
