"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/OptimizedImage";
import Star from "../Star";
import { me, photos, song } from "../content";
import { useSong } from "../useSong";
import s from "./television.module.css";

// Channel 1 is the title card. The rest are photos, each with the point the
// screen should centre on, because a tall photo loses its top and bottom here.
const channels = [
  null,
  { ...photos.singapore, focus: "50% 52%" },
  { ...photos.park, focus: "50% 22%" },
  { ...photos.rays, focus: "50% 42%" },
  { ...photos.crowd, focus: "50% 50%" },
  { ...photos.sparklers, focus: "50% 45%" },
  { ...photos.stadium, focus: "50% 60%" },
];

const TUNE_MS = 170;
const NOTE_MS = 1600;

/** A working set: change the channel, play the song through it, switch it off. */
export default function Television() {
  const [channel, setChannel] = useState(0);
  const [on, setOn] = useState(true);
  const [tuning, setTuning] = useState(false);
  const [volume, setVolumeLevel] = useState(7);
  const [note, setNote] = useState<"volume" | "song" | null>(null);
  const { playing, toggle, setVolume } = useSong();
  const tuneTimer = useRef<ReturnType<typeof setTimeout>>();
  const noteTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(
    () => () => {
      clearTimeout(tuneTimer.current);
      clearTimeout(noteTimer.current);
    },
    []
  );

  const show = (kind: "volume" | "song") => {
    setNote(kind);
    clearTimeout(noteTimer.current);
    noteTimer.current = setTimeout(() => setNote(null), NOTE_MS);
  };

  const tune = (step: number) => {
    if (!on) return;
    setChannel((current) => (current + step + channels.length) % channels.length);
    setTuning(true);
    clearTimeout(tuneTimer.current);
    tuneTimer.current = setTimeout(() => setTuning(false), TUNE_MS);
  };

  const turn = (step: number) => {
    if (!on) return;
    const next = Math.min(10, Math.max(0, volume + step));
    setVolumeLevel(next);
    setVolume(next / 10);
    show("volume");
  };

  const play = () => {
    if (!on) return;
    toggle();
    setVolume(volume / 10);
    show("song");
  };

  const power = () => {
    if (on && playing) toggle();
    setOn((value) => !value);
  };

  const photo = channels[channel];

  return (
    <div className={s.tv}>
      <div className={s.body}>
        <div className={s.bezel}>
          <div
            className={s.tube}
            data-on={on}
            data-tuning={tuning}
            role="group"
            aria-label={`Television, channel ${channel + 1} of ${channels.length}`}
          >
            <div className={s.picture}>
              {photo ? (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 799px) 92vw, 60vw"
                  className={s.photo}
                  style={{ aspectRatio: "auto", objectPosition: photo.focus }}
                />
              ) : (
                <h1 className={s.card}>
                  <span className={s.cardSmall}>Portfolio:</span>
                  <span className={s.cardName}>
                    {me.first} {me.middle}
                  </span>
                  <span className={s.cardLast}>{me.last}</span>
                </h1>
              )}
              <p className={s.osd} aria-hidden="true">
                CH {String(channel + 1).padStart(3, "0")}
              </p>
              {note === "volume" && (
                <p className={`${s.osd} ${s.osdLow}`} role="status">
                  VOL {"█".repeat(volume)}
                  {"░".repeat(10 - volume)}
                </p>
              )}
              {note === "song" && (
                <p className={`${s.osd} ${s.osdLow}`} role="status">
                  {playing ? `PLAY  ${song.title}, ${song.by}` : "STOP"}
                </p>
              )}
            </div>
            <span className={s.static} aria-hidden="true" />
            <span className={s.lines} aria-hidden="true" />
            <span className={s.glass} aria-hidden="true" />
            {/* Tapping the picture is the big version of the CH + button. */}
            <button type="button" className={s.tap} onClick={() => tune(1)} aria-label="Next channel" tabIndex={-1} />
          </div>
        </div>

        <div className={s.panel}>
          <span className={s.knob} aria-hidden="true" />
          <div className={s.plate}>
            <Star className={s.brand} />
            <div className={s.keys}>
              <label>
                <span>Play</span>
                <button type="button" onClick={play} aria-pressed={playing} aria-label={`Play ${song.title} by ${song.by}`} />
              </label>
              <label className={s.pair}>
                <span>&minus; Vol +</span>
                <span className={s.rocker}>
                  <button type="button" onClick={() => turn(-1)} aria-label="Volume down" />
                  <button type="button" onClick={() => turn(1)} aria-label="Volume up" />
                </span>
              </label>
              <label className={s.pair}>
                <span>&minus; Ch +</span>
                <span className={s.rocker}>
                  <button type="button" onClick={() => tune(-1)} aria-label="Previous channel" />
                  <button type="button" onClick={() => tune(1)} aria-label="Next channel" />
                </span>
              </label>
              <span className={s.lamp} data-on={on} aria-hidden="true" />
              <label>
                <span>Power</span>
                <button type="button" className={s.wide} onClick={power} aria-pressed={on} aria-label="Power" />
              </label>
            </div>
          </div>
        </div>
      </div>
      <span className={s.floor} aria-hidden="true" />

      {/* The shape of the glass: a rectangle that bows out on every side. */}
      <svg width="0" height="0" aria-hidden="true" className={s.defs}>
        <defs>
          <clipPath id="crt-glass" clipPathUnits="objectBoundingBox">
            <path d="M.06 .03Q.5 0 .94 .03Q.982 .034 .985 .09Q1 .5 .985 .91Q.982 .966 .94 .97Q.5 1 .06 .97Q.018 .966 .015 .91Q0 .5 .015 .09Q.018 .034 .06 .03Z" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
