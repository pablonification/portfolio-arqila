"use client";

import FitText from "../FitText";
import { song } from "../content";
import { useSong } from "../useSong";
import s from "./focus.module.css";

/** Plays and stops the song. `big` sets the song's name in poster type above the label. */
export default function Play({ className, big = false }: { className?: string; big?: boolean }) {
  const { playing, toggle } = useSong();
  return (
    <button type="button" className={className} aria-pressed={playing} onClick={toggle} data-song-button>
      {big ? (
        <span className={s.songWord} aria-hidden="true">
          <FitText em={3.26}>{song.title}</FitText>
        </span>
      ) : null}
      <span className={s.playLabel}>
        <span className={s.playIcon} data-playing={playing} aria-hidden="true" />
        {playing ? "Stop" : "Play"} {song.title}, {song.by}
      </span>
    </button>
  );
}
