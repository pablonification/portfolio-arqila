"use client";

import { useCallback, useEffect, useRef } from "react";
import { useHit } from "../useSong";
import k from "./kit.module.css";

/**
 * A word that is only sharp where you point. With no mouse (a phone, or before
 * the first move) the focus drifts across the word by itself. While the song
 * plays, each hard hit throws the focus to a new place in the word, unless
 * `hits` is off.
 */
export default function Focus({ children, drift = 0, hits = true }: { children: string; drift?: number; hits?: boolean }) {
  const word = useRef<HTMLSpanElement>(null);
  const throwFocus = useRef(() => {});
  useHit(useCallback(() => throwFocus.current(), []));

  useEffect(() => {
    const el = word.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0.5;
    let now = 0.5;
    let pointed = false;
    let thrown = 0;
    let frame = 0;

    const tick = (time: number) => {
      if (!pointed && !still && time > thrown) target = 0.5 + 0.4 * Math.sin(time / 2400 + drift);
      now += (target - now) * 0.09;
      el.style.setProperty("--fx", `${(now * 100).toFixed(2)}%`);
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = el.getBoundingClientRect();
      target = Math.min(1.1, Math.max(-0.1, (event.clientX - box.left) / box.width));
      pointed = true;
    };
    // Only run while the word is on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    watcher.observe(el);
    window.addEventListener("pointermove", move, { passive: true });
    throwFocus.current = () => {
      if (still || !hits) return;
      target = 0.08 + Math.random() * 0.84;
      // The slow drift waits a moment before it takes over again.
      thrown = performance.now() + 1200;
    };
    return () => {
      throwFocus.current = () => {};
      cancelAnimationFrame(frame);
      watcher.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [drift, hits]);

  return (
    <span ref={word} className={k.focus}>
      {[3, 2, 1, 0].map((level) => (
        <span key={level} className={k.focusLayer} data-level={level} aria-hidden={level !== 0}>
          {children}
        </span>
      ))}
    </span>
  );
}
