"use client";

import { useEffect, useRef, useState } from "react";
import {
  GRADUATION_THEME_EVENT,
  MUSIC_TOGGLE_EVENT,
  type GraduationThemeDetail,
  type MusicToggleDetail,
} from "@/lib/graduation-theme";

/**
 * The Graduation record sticker. The music bar further down owns the song;
 * this follows it, so the record spins no matter where playback started.
 * Put `recordRef` on the button and call `toggleMusic` when it is pressed.
 */
export function useRecord() {
  const [playing, setPlaying] = useState(false);
  const recordRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const follow = (event: Event) =>
      setPlaying((event as CustomEvent<GraduationThemeDetail>).detail.playing);
    window.addEventListener(GRADUATION_THEME_EVENT, follow);
    return () => window.removeEventListener(GRADUATION_THEME_EVENT, follow);
  }, []);

  const toggleMusic = () => {
    window.dispatchEvent(
      new CustomEvent<MusicToggleDetail>(MUSIC_TOGGLE_EVENT, {
        detail: { origin: recordRef.current },
      })
    );
  };

  return { playing, recordRef, toggleMusic };
}
