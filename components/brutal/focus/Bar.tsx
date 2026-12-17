"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { me } from "../content";
import s from "./bar.module.css";

// `barLabel` and `inBar` are for the bar on a wide screen. There, experience and
// awards sit side by side in one block, so the bar has one link for the pair.
// The phone menu lists every section, because on a phone the two are stacked.
const sections: { id: string; label: string; barLabel?: string; inBar?: boolean }[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience", barLabel: "Experience / Awards" },
  { id: "awards", label: "Awards", inBar: false },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];
// A link in the bar is marked while you are in its own section or the one it stands in for.
const pairs: Record<string, string[]> = { experience: ["experience", "awards"] };

type Ground = "blue" | "paper" | "ink";

/**
 * The navigation bar. It stays at the top of the screen and takes the colour of
 * whichever sheet sits right under it, so it always reads as that sheet's own
 * header. On a phone the links move into a full-screen menu.
 *
 * `home` is the address of the home page when this is shown on another page.
 * Leave it out on the home page itself, where the links scroll instead.
 * `socials` are the links shown at the foot of the phone menu.
 */
export default function Bar({ home, current, socials }: { home?: string; current?: string; socials?: ReactNode }) {
  const bar = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [ground, setGround] = useState<Ground>("blue");
  const [top, setTop] = useState(true);
  const [here, setHere] = useState<string[]>(current ? [current] : []);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const edge = (bar.current?.offsetHeight ?? 48) + 1;
      setTop(window.scrollY < 4);

      let under: Ground = "blue";
      document.querySelectorAll<HTMLElement>("[data-ground]").forEach((sheet) => {
        const box = sheet.getBoundingClientRect();
        if (box.top <= edge && box.bottom > edge) under = sheet.dataset.ground as Ground;
      });
      setGround(under);

      if (home !== undefined) return;
      // The section whose top has most recently passed. Two that sit side by side
      // share a top and are one block on the page, so both are marked.
      let at: string[] = [];
      let atTop = -Infinity;
      for (const id of [...sections.map((section) => section.id), "off"]) {
        const box = document.getElementById(id)?.getBoundingClientRect();
        if (!box || box.top > window.innerHeight * 0.4) continue;
        if (Math.abs(box.top - atTop) < 8) at.push(id);
        else if (box.top > atTop) {
          at = [id];
          atTop = box.top;
        }
      }
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const next = end ? ["contact"] : at;
      setHere((before) => (before.join() === next.join() ? before : next));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("hashchange", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("hashchange", queue);
    };
  }, [home]);

  // While the menu is open the page behind it stays put, and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") shut(true);
    };
    const wide = window.matchMedia("(min-width: 761px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = before;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  function shut(refocus = false) {
    setOpen(false);
    if (refocus) menuButton.current?.focus();
  }

  const to = (id: string) => (home === undefined ? `#${id}` : `${home}#${id}`);
  const name =
    home === undefined ? (
      <a href="#top" className={s.name} onClick={() => shut()}>
        {me.name}
      </a>
    ) : (
      <Link href={home} className={s.name} onClick={() => shut()}>
        {me.name}
      </Link>
    );

  return (
    <>
      <nav ref={bar} className={s.bar} data-ground={ground} data-top={top} aria-label="Main">
        {name}
        {sections
          .filter((section) => section.inBar !== false)
          .map(({ id, label, barLabel }) => (
            <Link key={id} href={to(id)} className={s.link} aria-current={(pairs[id] ?? [id]).some((part) => here.includes(part)) ? "true" : undefined}>
              {barLabel ?? label}
            </Link>
          ))}
        <a href={me.resume} className={s.link}>
          Resume
        </a>
        <button ref={menuButton} type="button" className={s.toggle} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
          Menu
        </button>
      </nav>

      <div id="menu" className={s.menu} data-open={open} role="dialog" aria-modal="true" aria-label="Menu">
        <div className={s.menuTop}>
          {name}
          <button ref={closeButton} type="button" className={s.toggle} onClick={() => shut(true)}>
            Close
          </button>
        </div>
        <ul className={s.big}>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <Link href={to(id)} aria-current={here.includes(id) ? "true" : undefined} onClick={() => shut()}>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a href={me.resume} onClick={() => shut()}>
              Resume
            </a>
          </li>
        </ul>
        <p className={s.menuFoot}>
          <a href={`mailto:${me.email}`} className={s.menuMail}>
            {me.email}
          </a>
          {socials}
        </p>
      </div>
    </>
  );
}
