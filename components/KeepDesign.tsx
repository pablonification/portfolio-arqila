"use client";

import { useEffect } from "react";

/*
  Keeps links in the design of the page you are looking at. middleware.ts picks a
  project page's design from the site-shown cookie, but another tab, or the browser
  loading the home page in the background, can change that cookie while this page is
  open. So the page writes its own design back before anything on it can open a link.
*/
const cookie = (design: "old" | "new") => `site-shown=${design}; path=/; samesite=lax`;

export default function KeepDesign({ design }: { design: "old" | "new" }) {
  useEffect(() => {
    const keep = () => {
      if (document.visibilityState === "visible" && !document.cookie.split("; ").includes(`site-shown=${design}`)) document.cookie = cookie(design);
    };
    // Links coming into view are loaded early, so scrolling counts too, but not on every frame.
    let last = -Infinity;
    const scrolled = (event: Event) => {
      if (event.timeStamp - last < 200) return;
      last = event.timeStamp;
      keep();
    };
    const events = ["pageshow", "focus", "pointerover", "pointerdown", "touchstart", "keydown"] as const;
    const options = { capture: true, passive: true };
    keep();
    document.addEventListener("visibilitychange", keep);
    window.addEventListener("scroll", scrolled, options);
    events.forEach((name) => window.addEventListener(name, keep, options));
    return () => {
      document.removeEventListener("visibilitychange", keep);
      window.removeEventListener("scroll", scrolled, options);
      events.forEach((name) => window.removeEventListener(name, keep, options));
    };
  }, [design]);

  // For a link opened before the page is ready. A page still in the background leaves the cookie alone.
  return <script dangerouslySetInnerHTML={{ __html: `if(document.visibilityState==="visible")document.cookie="${cookie(design)}"` }} />;
}
