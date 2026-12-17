import Link from "next/link";
import Image from "@/components/OptimizedImage";
import FitText from "../FitText";
import Star from "../Star";
import VersionSwitch from "../VersionSwitch";
import { awards, builds, jobs, links, me, photos, works, type Photo } from "../content";
import Burst from "../kit/Burst";
import Filters from "../kit/Filters";
import k from "../kit/kit.module.css";
import Pane from "./Pane";
import SongTile from "./SongTile";
import s from "./board.module.css";

const now = jobs.filter((job) => job.now);

// Loose blue squares over the first photo: left, top and size, in percent of the tile.
const confetti = [
  [6, 8, 5], [22, 3, 3.4], [84, 6, 4.4], [68, 14, 3], [3, 34, 3.6], [90, 30, 5.4],
  [12, 58, 4.6], [80, 52, 3.2], [72, 72, 5], [5, 84, 3.4], [30, 92, 4.2], [92, 88, 3.6],
];

function Print({ photo, position, sizes = "(max-width: 760px) 50vw, 34vw", priority }: { photo: Photo; position?: string; sizes?: string; priority?: boolean }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      priority={priority}
      className={`${k.cover} ${k.bw}`}
      style={{ aspectRatio: "auto", objectPosition: position ?? "50% 50%" }}
    />
  );
}

export default function Board() {
  return (
    <div data-brutal="board" className={s.page}>
      <Filters />
      <div className={k.grain} aria-hidden="true" />
      <VersionSwitch current="5" />

      <main className={s.board}>
        {/* ---------- Who ---------- */}
        <div className={s.tile}>
          <Print photo={photos.ye} position="40% 30%" priority />
          {confetti.map(([left, top, size], index) => (
            <i key={index} className={s.bit} style={{ left: `${left}%`, top: `${top}%`, width: `${size}%` }} />
          ))}
        </div>

        <h1 className={`${s.tile} ${s.shout}`} data-wide aria-label={me.name}>
          <span className={s.rough} aria-hidden="true">
            <span>
              <FitText em={2.77}>{me.first}</FitText>
            </span>
            <span>
              <FitText em={2.4}>{me.middle}</FitText>
            </span>
            <span className={s.shoutLast}>
              <FitText em={2.46}>{me.last}</FitText>
            </span>
          </span>
        </h1>

        <div className={s.tile}>
          <Print photo={photos.sparklers} position="50% 40%" />
          <Star className={s.bigStar} />
        </div>

        <Pane className={`${s.tile} ${s.paneTile}`}>
          <Print photo={photos.crowd} position="50% 22%" />
        </Pane>

        <div className={`${s.tile} ${s.framed}`}>
          <div className={s.frame}>
            <Print photo={photos.singapore} position="50% 62%" />
            <span className={s.frameName}>{me.name}</span>
          </div>
          <p className={s.frameNote}>
            <span>{me.job}</span>
            <span>bandung, id</span>
          </p>
        </div>

        <div className={s.tile}>
          <Print photo={photos.park} position="50% 30%" />
          <Burst className={s.headBurst} seed={23} points={10} />
        </div>

        <div className={`${s.tile} ${s.blurTile}`}>
          <span className={s.blurWord} aria-hidden="true">
            Build
          </span>
        </div>

        <div className={`${s.tile} ${s.about}`} data-wide>
          <Burst className={s.aboutBurst} seed={4} points={12} inner={0.3} />
          <p className={s.aboutLine}>{me.line}</p>
          <p>
            {me.about} {me.school}.
          </p>
        </div>

        <SongTile>
          <Print photo={photos.rays} position="50% 40%" />
        </SongTile>

        {/* ---------- Work ---------- */}
        {works.map((work, index) => (
          <Link key={work.slug} href={`/works/${work.slug}`} className={`${s.tile} ${s.work}`} data-look={index % 3}>
            <span className={s.shot}>
              <Image
                src={work.image.src}
                alt=""
                width={work.image.width}
                height={work.image.height}
                sizes="(max-width: 760px) 50vw, 34vw"
                className={`${k.cover} ${k.bw}`}
                style={{ aspectRatio: "auto", objectPosition: work.image.position ?? "50% 50%" }}
              />
            </span>
            <span className={s.workName}>{work.short}</span>
            <span className={s.chip}>
              {String(index + 1).padStart(2, "0")} / {(work.proof ?? work.role).toLowerCase()}
            </span>
            <span className={s.more}>{work.what}</span>
          </Link>
        ))}

        {/* ---------- Record ---------- */}
        <div className={`${s.tile} ${s.list}`} data-tone="ink" data-wide>
          <h2>
            Four jobs
            <br />
            at once
          </h2>
          <ul>
            {now.map((job) => (
              <li key={job.at}>
                <b>{job.at}</b>
                <span>{job.role.toLowerCase()}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${s.tile} ${s.list}`} data-tone="paper" data-wide>
          <h2>
            Seven on
            <br />
            the shelf
          </h2>
          <ul>
            {awards.map((award) => (
              <li key={award.event}>
                <b>{award.place}</b>
                <span>
                  {award.event.toLowerCase()}, {award.year}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${s.tile} ${s.list}`} data-tone="blue" data-wide>
          <h2>
            Built on
            <br />
            deadline
          </h2>
          <ul>
            {builds.map((build) => (
              <li key={build.name}>
                <a href={build.href} target="_blank" rel="noreferrer">
                  <b>{build.name}</b>
                  <span>{(build.result || build.tag).toLowerCase()}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Contact ---------- */}
        <div className={`${s.tile} ${s.cut}`}>
          <Print photo={photos.stadium} />
          <span className={s.cutSheet} aria-hidden="true" />
        </div>

        <footer className={`${s.tile} ${s.contact}`} data-wide data-span="2">
          <p className={s.spread}>
            <span>say</span>
            <span>something</span>
            <span>i</span>
            <span>answer</span>
            <span>fast</span>
          </p>
          <a className={s.mail} href={`mailto:${me.email}`} aria-label={`Email ${me.email}`}>
            <FitText em={8.93}>{me.email}</FitText>
          </a>
          <p className={s.spread}>
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label.toLowerCase()}
              </a>
            ))}
            <a href={me.resume}>resume</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
