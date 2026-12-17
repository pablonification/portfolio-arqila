/*
  While the song plays, the two inks trade places: everything printed blue goes
  black and everything black goes blue. The new ink spreads out in a circle
  from the play button, and draws back into it when the song stops.

  There is one fact (`want`: is the song playing) and one place that prints it
  onto the page (`print`). The spreading circle is only a picture laid over
  that change. If it is cut short, skipped or never starts, the page still ends
  on the right inks.
*/

type Point = { x: number; y: number };
type Moving = { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void };

/** How long the ink takes to spread, in milliseconds. */
const SPREAD = 850;

let want = false;
let shown = false;
let moving: Moving | null = null;
let pressed: (Point & { when: number }) | null = null;
const prints = new Set<(swapped: boolean) => void>();

export const inksSwapped = () => shown;

/** Tells a halftone print when the inks change, so it can be printed again. */
export function onInks(print: (swapped: boolean) => void) {
  prints.add(print);
  return () => {
    prints.delete(print);
  };
}

/** Remembers where the play button was when it was pressed, so the ink can start there. */
export function pressedAt(button: Element) {
  const box = button.getBoundingClientRect();
  pressed = { x: box.left + box.width / 2, y: box.top + box.height / 2, when: performance.now() };
}

// The button just pressed. If the song stopped by itself, the button where it is now, or the edge of the screen nearest to it.
function start(): Point {
  if (pressed && performance.now() - pressed.when < 2000) return pressed;
  const box = document.querySelector("[data-song-main]")?.getBoundingClientRect();
  if (!box) return { x: window.innerWidth / 2, y: window.innerHeight };
  return { x: box.left + box.width / 2, y: Math.min(window.innerHeight, Math.max(0, box.top + box.height / 2)) };
}

/** Prints the page in the inks the song asks for. Safe to call at any time, any number of times. */
function print() {
  const page = document.querySelector<HTMLElement>("[data-brutal]");
  if (page) {
    if (want) page.dataset.inks = "swapped";
    else delete page.dataset.inks;
  }
  if (shown === want) return;
  shown = want;
  prints.forEach((each) => each(shown));
}

/** `atOnce` skips the spreading circle. */
export function swapInks(next: boolean, atOnce = false) {
  want = next;
  const html = document.documentElement;
  const move = (document as { startViewTransition?: (change: () => void) => Moving }).startViewTransition;
  // With reduced motion, in a hidden tab, or in a browser that cannot do it, the inks change at once.
  if (atOnce || !move || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    moving?.skipTransition();
    return print();
  }
  // Pressed twice before the first change was even drawn: nothing to show.
  if (want === shown) {
    moving?.skipTransition();
    return;
  }

  const { x, y } = start();
  const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  html.style.setProperty("--wash-x", `${Math.round(x)}px`);
  html.style.setProperty("--wash-y", `${Math.round(y)}px`);
  html.style.setProperty("--wash-reach", `${Math.ceil(reach)}px`);
  html.dataset.wash = want ? "in" : "out";

  let mine: Moving;
  try {
    // Starting a new one cuts any earlier one short. `print` reads what the song wants at the moment it runs.
    mine = move.call(document, print);
  } catch {
    delete html.dataset.wash;
    return print();
  }
  moving = mine;
  const settle = () => {
    if (moving !== mine) return;
    moving = null;
    delete html.dataset.wash;
    print();
  };
  mine.ready.catch(() => {});
  mine.finished.then(settle, settle);
  // If the browser never finishes it, finish it for it.
  window.setTimeout(() => {
    if (moving !== mine) return;
    mine.skipTransition();
    settle();
  }, SPREAD + 1500);
}

/*
  The page-wide rules the spreading ink needs. They cannot live in a CSS module.
  The circle is a CSS animation on the picture the browser takes of the page, so
  it ends with that picture and leaves nothing behind for the next one.
  Starting: the new inks grow over the old page. Stopping: the old page shrinks
  back into the button, with the new one waiting underneath.
*/
export const WASH = `
@keyframes wash-grow { from { clip-path: circle(0px at var(--wash-x) var(--wash-y)); } to { clip-path: circle(var(--wash-reach) at var(--wash-x) var(--wash-y)); } }
@keyframes wash-shrink { from { clip-path: circle(var(--wash-reach) at var(--wash-x) var(--wash-y)); } to { clip-path: circle(0px at var(--wash-x) var(--wash-y)); } }
html[data-wash]::view-transition { pointer-events: none; }
html[data-wash]::view-transition-group(root) { animation: none; }
html[data-wash]::view-transition-old(root), html[data-wash]::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
html[data-wash="in"]::view-transition-new(root) { animation: wash-grow ${SPREAD}ms cubic-bezier(0.45, 0, 0.15, 1) both; }
html[data-wash="out"]::view-transition-old(root) { z-index: 1; animation: wash-shrink ${SPREAD}ms cubic-bezier(0.45, 0, 0.15, 1) both; }
html[data-wash="out"]::view-transition-new(root) { z-index: 0; }
`;
