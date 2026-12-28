"use client";

import { useEffect } from "react";

/*
  Keeps links in the design of the page you are looking at. middleware.ts picks a
  project page's design from the site-shown cookie, but another tab, or the browser
  loading the home page in the background, can change that cookie while this page is
  open. So the page writes its own design back before anything on it can open a link.
  Goes on the pages that exist in both designs. A page still in the background leaves
  the cookie alone, and some embedded frames do not allow cookies at all.
*/
type Design = "old" | "new";
const cookie = (design: Design) => `site-shown=${design}; path=/; samesite=lax`;

// For a link opened before the page is ready.
const early = (design: Design) =>
  `(function(){function k(){try{if(document.visibilityState==="visible")document.cookie="${cookie(design)}"}catch(e){}}k();document.addEventListener("visibilitychange",k,{once:true})})()`;

// Scrolling counts too: links coming into view are loaded early. "click" is for screen readers, "beforeunload" for a reload.
const EVENTS = ["pageshow", "focus", "scroll", "pointerover", "pointerdown", "touchstart", "keydown", "click", "beforeunload"];

export default function KeepDesign({ design }: { design: Design }) {
  useEffect(() => {
    const keep = () => {
      try {
        if (document.visibilityState === "visible" && !document.cookie.split("; ").includes(`site-shown=${design}`)) document.cookie = cookie(design);
      } catch {}
    };
    const options = { capture: true, passive: true };
    keep();
    document.addEventListener("visibilitychange", keep);
    EVENTS.forEach((name) => window.addEventListener(name, keep, options));
    return () => {
      document.removeEventListener("visibilitychange", keep);
      EVENTS.forEach((name) => window.removeEventListener(name, keep, options));
    };
  }, [design]);

  return <script dangerouslySetInnerHTML={{ __html: early(design) }} />;
}
