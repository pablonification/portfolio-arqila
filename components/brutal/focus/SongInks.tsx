"use client";

import { useEffect } from "react";
import { useSong } from "../useSong";
import { WASH, swapInks } from "./swap";

/** Swaps the page's two inks for as long as the song plays. Shows nothing itself. */
export default function SongInks() {
  const { playing } = useSong();
  useEffect(() => swapInks(playing), [playing]);
  useEffect(() => {
    // Coming back to a tab that was hidden while the song started or stopped: make sure the inks match.
    const check = () => {
      if (!document.hidden) swapInks(playing, true);
    };
    document.addEventListener("visibilitychange", check);
    return () => document.removeEventListener("visibilitychange", check);
  }, [playing]);
  // Leaving the page puts the inks back, with no animation.
  useEffect(() => () => swapInks(false, true), []);
  return <style dangerouslySetInnerHTML={{ __html: WASH }} />;
}
