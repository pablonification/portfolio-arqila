"use client";

import type { ReactNode } from "react";
import { song } from "../content";
import { useSong } from "../useSong";
import s from "./board.module.css";

/** The whole tile is the play button. */
export default function SongTile({ children }: { children: ReactNode }) {
  const { playing, toggle } = useSong();
  return (
    <button
      type="button"
      className={`${s.tile} ${s.songTile}`}
      aria-pressed={playing}
      aria-label={`${playing ? "Stop" : "Play"} ${song.title} by ${song.by}`}
      onClick={toggle}
      data-playing={playing}
    >
      {children}
      <span className={s.songWord} aria-hidden="true">
        {song.title}
      </span>
      <span className={s.chip}>
        {playing ? "playing. tap to stop" : "tap to play"} / {song.by.toLowerCase()}, {song.album.toLowerCase()}
      </span>
    </button>
  );
}
