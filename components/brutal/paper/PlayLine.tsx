"use client";

import { song } from "../content";
import { useSong } from "../useSong";
import s from "./paper.module.css";

export default function PlayLine() {
  const { playing, toggle } = useSong();
  return (
    <button type="button" className={s.play} aria-pressed={playing} onClick={toggle}>
      <span className={s.playIcon} data-playing={playing} aria-hidden="true" />
      <span className={s.song}>{song.title}</span>
      <span className={s.artist}>
        {song.by}, {song.album}
        <br />
        {playing ? "Playing. Press to stop." : "Press to play."}
      </span>
    </button>
  );
}
