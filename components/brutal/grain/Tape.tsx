"use client";

import { song } from "../content";
import { useSong } from "../useSong";
import s from "./grain.module.css";

export default function Tape() {
  const { playing, toggle } = useSong();
  return (
    <button type="button" className={s.tape} aria-pressed={playing} onClick={toggle}>
      <span className={s.tapeIcon} data-playing={playing} aria-hidden="true" />
      <span>
        {playing ? "stop" : "play"} {song.title.toLowerCase()}
      </span>
      <i>
        {song.by.toLowerCase()}, {song.album.toLowerCase()}, 2013
      </i>
    </button>
  );
}
