"use client";

import { pageTop } from "@/components/Runway";
import { useSyncExternalStore } from "react";
import { BORING_KEY } from "@/lib/boring-mode";

const CHANGE = "boring-mode-change";
// How long the stickers and the photo take to clear off before the page swaps.
const CLEAR_MS = 340;

let busy = false;
let settle = 0;

const root = () => document.documentElement;

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  return () => window.removeEventListener(CHANGE, onChange);
}

// "Leaving" already counts as boring, so the switch flips the moment it is pressed.
const read = () =>
  root().hasAttribute("data-boring") || root().hasAttribute("data-leaving");

function setBoring(next: boolean) {
  if (busy || next === read()) return;
  window.clearTimeout(settle);

  try {
    localStorage.setItem(BORING_KEY, next ? "1" : "0");
  } catch {
    // Private windows may refuse storage; the mode still works until reload.
  }

  const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Older browsers can't morph one hero into the other; they swap in place.
  const morph = animate && Boolean(document.startViewTransition);

  const apply = () => {
    root().toggleAttribute("data-boring", next);
    root().removeAttribute("data-leaving");
    // Coming back, the stickers wait for the sheet to finish growing.
    root().toggleAttribute("data-returning", !next && morph);
    window.scrollTo({ top: pageTop(), behavior: "instant" });
    window.dispatchEvent(new Event(CHANGE));
  };

  if (!animate) {
    apply();
    return;
  }

  busy = true;
  const swap = () => {
    if (!morph) {
      apply();
      busy = false;
      return;
    }
    document.startViewTransition(apply).finished.finally(() => {
      busy = false;
      // Once everything is stuck back on, later visits arrive the normal way.
      settle = window.setTimeout(() => root().removeAttribute("data-returning"), 2500);
    });
  };

  if (next) {
    root().setAttribute("data-leaving", "");
    window.dispatchEvent(new Event(CHANGE));
    window.setTimeout(swap, CLEAR_MS);
  } else {
    swap();
  }
}

/** Boring mode strips the home page's hero down and hides the About section. */
export function useBoringMode() {
  const boring = useSyncExternalStore(subscribe, read, () => false);
  return [boring, setBoring] as const;
}
