"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import { links, song } from "../content";
import { songTime, useMeter, useProgress, useSong } from "../useSong";
import Mark from "./Mark";
import Meter from "./Meter";
import Stack from "./Stack";
import { pressedAt } from "./swap";
import { CLAPS, CLEAN, KICKS, PEAKS, SECONDS, STEP, SYNTH, VOICE } from "./peaks";
import s from "./focus.module.css";

const spotify = links.find((link) => link.label === "Spotify");

// How many hard steps the name's height moves in, and how tall the top one is.
const STEPS = 6;
const TOP = 2.6;
// How far the name is knocked over by a kick (forwards) and by a clap (back), in degrees, and for how long: all the way, then half way, then upright again.
const KICK = -15;
const CLAP = 11;
const HIT = 0.08;
const HALF = 0.15;
// Where the sharp part of the name ends when the voice reaches 0 to 7 letters, in ems from the left. Measured from the typeface: the ends of O, N, S, I, G, H and T.
const SAID = [0, 1.017, 1.8, 2.468, 2.713, 3.421, 4.094, 4.95];

/** How long ago the last of these hits landed, in seconds. A long time if there has been none yet. */
function since(hits: number[], at: number) {
  const now = at * 100;
  let low = 0;
  let high = hits.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (hits[mid] <= now) low = mid + 1;
    else high = mid;
  }
  return low ? (now - hits[low - 1]) / 100 : 99;
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/**
 * The song's own section: a cover, a play button, the name, and the whole
 * track drawn as a row of dots, one per slice, bigger where it is louder. The
 * row is the seek bar: the dots already played are white.
 *
 * The name is the one thing on the page that distorts. While the song plays it
 * is driven by the song's three parts, each moving one thing: the synth pulls
 * the letters tall, the drums knock them over, and the voice brings them into
 * focus. It goes clean and still for as long as the choir sings. Pointing at it when nothing is playing turns it up one step. See
 * `.songWord` in the styles.
 */
export default function Player() {
  const { playing, toggle } = useSong();
  const { time, duration, seek } = useProgress();
  const bar = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLHeadingElement>(null);

  // While the song plays, the name is driven by the song itself: each part of the song moves one thing about it.
  const drive = useRef({ step: -1, follow: 0, said: 0, letters: -1, lean: 0, clean: false, last: 0 });
  const live = useCallback(() => {
    const el = word.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const now = drive.current;
    const at = songTime();
    // The choir: clean, sharp and still for exactly as long as it sings.
    if (at >= CLEAN[0] && at < CLEAN[1]) {
      if (now.clean) return;
      drive.current = { step: -1, follow: 0, said: 0, letters: -1, lean: 0, clean: true, last: 0 };
      el.dataset.live = "clean";
      for (const name of ["--gain", "--said", "--lean"]) el.style.removeProperty(name);
      return;
    }
    // How long since the last frame, so everything moves at the same speed on a slow phone and a fast screen.
    const time = performance.now();
    const passed = now.last ? Math.min(0.1, (time - now.last) / 1000) : 0;
    now.last = time;
    const slot = Math.min(SYNTH.length - 1, Math.floor(at / STEP));

    // The synth sets how tall the letters are pulled. Up at once, down fast: a stab, not a swell.
    now.follow = Math.max(+SYNTH[slot] / 9, now.follow * Math.pow(0.82, passed * 60));
    // It moves in hard steps, and only when the sound has clearly moved on from the step it is on.
    const exact = now.follow * STEPS;
    if (now.clean || now.step < 0 || Math.abs(exact - now.step) > 0.7) {
      now.step = Math.round(exact);
      el.style.setProperty("--gain", (1.12 + (now.step / STEPS) * (TOP - 1.12)).toFixed(3));
    }

    // The voice sets how much of the name is sharp, a letter at a time from the left: the louder the word he says, the further it reaches. It falls back one letter at a time, so a line reads as one run and not as a flicker.
    now.said = Math.max(+VOICE[slot], now.said - passed / 0.07);
    const letters = Math.round(now.said);
    if (letters !== now.letters) {
      now.letters = letters;
      el.style.setProperty("--said", `${SAID[letters]}em`);
    }

    // The drums knock it over. A kick throws it forwards and a clap throws it back, then it stands straight up again in two moves.
    const kick = since(KICKS, at);
    const clap = since(CLAPS, at);
    const age = Math.min(kick, clap);
    const lean = age < HALF ? (kick <= clap ? KICK : CLAP) * (age < HIT ? 1 : 0.5) : 0;
    if (lean !== now.lean) {
      now.lean = lean;
      el.style.setProperty("--lean", `${lean}deg`);
    }

    if (now.clean || el.dataset.live !== "drive") el.dataset.live = "drive";
    now.clean = false;
  }, []);
  useMeter(live);
  // Paused or over: back to rest.
  useEffect(() => {
    if (playing) return;
    drive.current = { step: -1, follow: 0, said: 0, letters: -1, lean: 0, clean: false, last: 0 };
    const el = word.current;
    if (!el) return;
    delete el.dataset.live;
    for (const name of ["--gain", "--said", "--lean"]) el.style.removeProperty(name);
  }, [playing]);

  const total = duration || SECONDS;
  const played = Math.min(1, time / total);

  const seekTo = (event: PointerEvent) => {
    const box = bar.current?.getBoundingClientRect();
    if (box) seek(Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)) * total);
  };

  const onKey = (event: KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: 15, PageDown: -15, Home: -total, End: total };
    const step = steps[event.key];
    if (step === undefined) return;
    event.preventDefault();
    seek(time + step);
  };

  return (
    <section className={s.player} id="song" data-ground="ink" aria-labelledby="song-head">
      <div className={`${s.spread} ${s.head}`}>
        <h2 id="song-head">The song</h2>
        <span>Press play and see what happens.</span>
      </div>
      <div className={s.deck}>
        {/* The album's own cover, as it is: the one place on the page with a colour that is not blue. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.cover} src="/v4/yeezus.webp" width={640} height={640} alt={`The cover of ${song.album} by ${song.by}: a clear CD case with no artwork, sealed with a strip of red tape`} loading="lazy" decoding="async" />
        <button
          type="button"
          className={s.key}
          aria-pressed={playing}
          aria-label={`${playing ? "Pause" : "Play"} ${song.title}, ${song.by}`}
          data-song-main
          onClick={(event) => {
            pressedAt(event.currentTarget);
            toggle();
          }}
        >
          <span className={s.keyIcon} data-playing={playing} aria-hidden="true" />
          <span className={s.keyWord} aria-hidden="true">
            {playing ? "Pause" : "Play"}
            <Meter dots={7} />
          </span>
        </button>
        {/* The name plays the song too: it is the biggest thing here, so it is what gets pressed. The button beside it is still the one the keyboard and screen readers use. */}
        <div
          className={s.track}
          onClick={(event) => {
            if ((event.target as Element).closest("a")) return;
            pressedAt(document.querySelector("[data-song-main]") ?? event.currentTarget);
            toggle();
          }}
        >
          <h3 ref={word} className={s.songWord} aria-label={song.title}>
            <Stack lines={[{ text: song.title, em: 4.37 }]} />
          </h3>
          <p className={s.spread}>
            <span>
              {song.by}, {song.album} ({song.edit})
            </span>
            {spotify ? (
              <a href={spotify.href} target="_blank" rel="noreferrer" className={s.spotify}>
                <Mark name="Spotify" />
                My Spotify
              </a>
            ) : null}
          </p>
        </div>
      </div>
      <div className={s.seek}>
        <span>{clock(time)}</span>
        <div
          ref={bar}
          className={s.dots}
          role="slider"
          tabIndex={0}
          aria-label={`Position in ${song.title}`}
          aria-valuemin={0}
          aria-valuemax={Math.round(total)}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${clock(time)} of ${clock(total)}`}
          onKeyDown={onKey}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            seekTo(event);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) seekTo(event);
          }}
        >
          {PEAKS.map((peak, index) => (
            <i key={index} data-played={(index + 0.5) / PEAKS.length <= played && time > 0} style={{ scale: (0.24 + 0.76 * Math.pow(peak, 1.5)).toFixed(2) }} />
          ))}
        </div>
        <span>{clock(total)}</span>
      </div>
    </section>
  );
}
