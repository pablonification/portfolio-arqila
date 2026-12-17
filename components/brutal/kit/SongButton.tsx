"use client";

import { song } from "../content";
import { useSong } from "../useSong";

/** A plain button that plays the one song. Each version styles it through `className`. */
export default function SongButton({ className }: { className?: string }) {
  const { playing, toggle } = useSong();
  return (
    <button type="button" className={className} aria-pressed={playing} onClick={toggle} data-playing={playing}>
      <i aria-hidden="true" />
      {playing ? "stop" : "play"} {song.title.toLowerCase()}, {song.by.toLowerCase()}
    </button>
  );
}
