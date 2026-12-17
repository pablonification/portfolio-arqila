"use client";

import { useEffect, useSyncExternalStore } from "react";
import { song } from "./content";

/*
  The one song, shared by every button on the page. While it plays, the page
  can listen in: `--beat` (how hard the low end is hitting, 0 to 1) is written
  onto the page's root element, which also gets `data-song="on"`, so styles can
  hang their reactions off those. Scripts listen with `useMeter` and `useHit`.
*/

type Meter = (bins: Uint8Array, beat: number) => void;

let audio: HTMLAudioElement | null = null;
let context: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let bins: Uint8Array<ArrayBuffer> | null = null;
let playing = false;
let frame = 0;
let users = 0;
let time = 0;
let length = 0;

const watchers = new Set<() => void>();
const clocks = new Set<() => void>();
const meters = new Set<Meter>();
const hits = new Set<() => void>();

const root = () => document.querySelector<HTMLElement>("[data-brutal]") ?? document.documentElement;

function listen() {
  let beat = 0;
  let usual = 0;
  let loudest = 0.05;
  let frames = 0;
  let lastHit = 0;
  let last: Uint8Array | null = null;
  const el = root();
  el.dataset.song = "on";

  const tick = (time: number) => {
    if (analyser && bins) {
      analyser.getByteFrequencyData(bins);
      last ??= new Uint8Array(bins);
      // A hit is the sound suddenly getting louder: add up how much every band rose since the last frame.
      let rise = 0;
      for (let i = 1; i < 80; i++) {
        if (bins[i] > last[i]) rise += bins[i] - last[i];
        last[i] = bins[i];
      }
      rise /= 79 * 255;
      frames++;
      // Judge each rise against what is usual for this part of the song, so quiet and loud parts both move.
      usual += (rise - usual) * 0.05;
      loudest = Math.max(rise, loudest * 0.996);
      const punch = frames < 20 ? 0 : Math.min(1, Math.max(0, (rise - usual * 1.3) / Math.max(0.012, loudest - usual * 1.3)));
      beat = Math.max(punch, beat * 0.86);
      el.style.setProperty("--beat", beat.toFixed(3));
      if (punch > 0.42 && time - lastHit > 210) {
        lastHit = time;
        hits.forEach((hit) => hit());
      }
      meters.forEach((meter) => meter(bins!, beat));
    }
    frame = requestAnimationFrame(tick);
  };
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(tick);
}

function quiet() {
  cancelAnimationFrame(frame);
  const el = root();
  delete el.dataset.song;
  el.style.removeProperty("--beat");
}

function set(next: boolean) {
  if (playing === next) return;
  playing = next;
  if (next) listen();
  else quiet();
  watchers.forEach((watch) => watch());
}

function read() {
  if (!audio) return;
  // Whole steps, so listeners are only told when the clock they show would change.
  const nextTime = Math.round(audio.currentTime * 4) / 4;
  const nextLength = Number.isFinite(audio.duration) ? audio.duration : 0;
  if (nextTime === time && nextLength === length) return;
  time = nextTime;
  length = nextLength;
  clocks.forEach((clock) => clock());
}

/** Makes the player the first time it is needed. */
function ready() {
  if (!audio) {
    audio = new Audio(song.src);
    audio.addEventListener("ended", () => set(false));
    audio.addEventListener("pause", () => set(false));
    audio.addEventListener("play", () => set(true));
    for (const event of ["timeupdate", "durationchange", "seeked", "ended"]) audio.addEventListener(event, read);
    // Listening in is a bonus. If the browser refuses, the song still plays.
    try {
      context = new AudioContext();
      analyser = context.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.7;
      context.createMediaElementSource(audio).connect(analyser);
      analyser.connect(context.destination);
      bins = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      analyser = null;
    }
  }
  return audio;
}

function toggle() {
  const audio = ready();
  if (audio.paused) {
    void context?.resume();
    void audio.play().catch(() => set(false));
  } else audio.pause();
}

/** Jumps to a point in the song, in seconds. It stays paused if it was paused. */
function seek(to: number) {
  const audio = ready();
  const end = Number.isFinite(audio.duration) ? audio.duration : Infinity;
  audio.currentTime = Math.min(Math.max(0, to), Math.max(0, end - 0.25));
  read();
}

/** Where the song is right now, in seconds, to the exact moment. For anything that has to keep time with it frame by frame. */
export function songTime() {
  return audio?.currentTime ?? 0;
}

function setVolume(volume: number) {
  if (audio) audio.volume = Math.min(1, Math.max(0, volume));
}

const subscribe = (watch: () => void) => {
  watchers.add(watch);
  return () => {
    watchers.delete(watch);
  };
};

/** Plays the one song. The file is only fetched the first time it is played. */
export function useSong() {
  const isPlaying = useSyncExternalStore(
    subscribe,
    () => playing,
    () => false,
  );

  // The song stops when the last thing that could play it leaves the page.
  useEffect(() => {
    users++;
    return () => {
      users--;
      if (users === 0) audio?.pause();
    };
  }, []);

  return { playing: isPlaying, toggle, setVolume };
}

const subscribeClock = (clock: () => void) => {
  clocks.add(clock);
  return () => {
    clocks.delete(clock);
  };
};

/** Where the song is, in seconds, and how long it runs. The length is 0 until the file has been opened. */
export function useProgress() {
  const at = useSyncExternalStore(
    subscribeClock,
    () => time,
    () => 0,
  );
  const of = useSyncExternalStore(
    subscribeClock,
    () => length,
    () => 0,
  );
  return { time: at, duration: of, seek };
}

/** Calls back on every frame while the song plays, with the loudness of each pitch band. */
export function useMeter(meter: Meter) {
  useEffect(() => {
    meters.add(meter);
    return () => {
      meters.delete(meter);
    };
  }, [meter]);
}

/** Calls back on each hard hit in the song. */
export function useHit(hit: () => void) {
  useEffect(() => {
    hits.add(hit);
    return () => {
      hits.delete(hit);
    };
  }, [hit]);
}
