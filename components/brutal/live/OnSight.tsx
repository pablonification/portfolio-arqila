"use client";

import FitText from "../FitText";
import { song } from "../content";
import { useSong } from "../useSong";
import s from "./live.module.css";

export default function OnSight() {
  const { playing, toggle } = useSong();
  return (
    <button type="button" className={s.song} aria-pressed={playing} onClick={toggle} aria-label={`${playing ? "Stop" : "Play"} ${song.title} by ${song.by}`}>
      <FitText em={3.99}>
        <span className={s.songIcon} data-playing={playing} aria-hidden="true" />
        {song.title}
      </FitText>
      <span className={s.typed}>
        {song.by}, {song.album}. {playing ? "Playing. Press to stop." : "Press to play."}
      </span>
    </button>
  );
}
