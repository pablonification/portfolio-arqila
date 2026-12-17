"use client";

import { useEffect, useState } from "react";
import { song } from "../content";
import { useSong } from "../useSong";
import Meter from "./Meter";
import s from "./focus.module.css";

/**
 * A small strip that follows you down the page while the song is on, so it can
 * be stopped from anywhere. It steps aside whenever one of the page's own play
 * buttons is on screen.
 */
export default function NowPlaying() {
  const { playing, toggle } = useSong();
  const [away, setAway] = useState(false);

  useEffect(() => {
    const seen = new Set<Element>();
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(entry.target);
        else seen.delete(entry.target);
      }
      setAway(seen.size === 0);
    });
    document.querySelectorAll("[data-song-button]").forEach((button) => watcher.observe(button));
    return () => watcher.disconnect();
  }, []);

  const on = playing && away;
  return (
    <button type="button" className={s.now} data-on={on} tabIndex={on ? 0 : -1} aria-hidden={!on} aria-label={`Stop ${song.title}, ${song.by}`} onClick={toggle}>
      <span className={s.playIcon} data-playing="true" aria-hidden="true" />
      <span>Stop {song.title}</span>
      <Meter dots={9} />
    </button>
  );
}
