"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/*
  Safari 26 on iPhone starts the page under the status bar and fills the space
  behind the clock with one flat colour. The only page content it shows up there
  is content that has scrolled past the top. So on those phones the page gets a
  short extra strip at the top (see --runway in globals.css) and rests just below
  it: the background runs up behind the clock, and everything else stays put.
  In-app browsers that identify as Safari 26 get it too. Later versions behave differently.
*/
const RUNWAY = 64;

const RUNWAY_REST = `if(document.documentElement.hasAttribute("data-runway")&&!document.getElementById(location.hash.slice(1))&&scrollY<${RUNWAY})scrollTo({top:${RUNWAY},behavior:"instant"})`;

/** Where the top of the page is: below the extra strip, when there is one. */
export const pageTop = () => (document.documentElement.hasAttribute("data-runway") ? RUNWAY : 0);

/** Goes after the page's content, so there is something to scroll when its script runs. */
export default function Runway() {
  const pathname = usePathname();

  // A new page opens at the very top. Move past the strip before it is painted.
  // A link to a section scrolls there by itself, if that section exists.
  useLayoutEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (!section && window.scrollY < pageTop()) window.scrollTo({ top: pageTop(), behavior: "instant" });
  }, [pathname]);

  // Whoever scrolls into the strip is brought back once they let go.
  useEffect(() => {
    if (!pageTop()) return;
    let touching = false;
    let timer = 0;
    const settle = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!touching && window.scrollY < pageTop()) window.scrollTo({ top: pageTop() });
      }, 120);
    };
    const touch = (event: TouchEvent) => {
      touching = event.touches.length > 0;
      settle();
    };
    const events = ["touchstart", "touchend", "touchcancel"] as const;
    window.addEventListener("scroll", settle, { passive: true });
    events.forEach((name) => window.addEventListener(name, touch, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", settle);
      events.forEach((name) => window.removeEventListener(name, touch));
    };
  }, []);

  return <script dangerouslySetInnerHTML={{ __html: RUNWAY_REST }} />;
}
