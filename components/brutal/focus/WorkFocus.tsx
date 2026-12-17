"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import Arrow from "../Arrow";
import { works, type Work } from "../content";
import k from "../kit/kit.module.css";
import { Logo } from "./Mark";
import s from "./focus.module.css";

/** A project's screenshot, printed in blue ink on white. */
function Shot({ work, sizes }: { work: Work; sizes: string }) {
  return (
    <Image
      src={work.image.src}
      alt=""
      width={work.image.width}
      height={work.image.height}
      sizes={sizes}
      className={`${k.cover} ${k.duo}`}
      style={{ aspectRatio: "auto", objectPosition: work.image.position ?? "50% 50%" }}
    />
  );
}

/**
 * The work list. Only one row is in focus at a time, and one function decides
 * which, from where the mouse and the page are right now:
 *
 * - the mouse is on a row: that row, once it is a few pixels inside it;
 * - the mouse is anywhere else in the block (on the plate, or in the gap on the
 *   way to it): nothing changes, so what you see is what opens;
 * - the page scrolls with no mouse over the block: the row nearest the middle
 *   of the screen. A new row has to be clearly nearer before it takes over.
 *
 * Either way a change needs a clear step past the line between two rows, so
 * the picture never flips back and forth on that line.
 */
export default function WorkFocus() {
  const list = useRef<HTMLOListElement>(null);
  const plate = useRef<HTMLAnchorElement>(null);
  const shownRow = useRef(0);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let frame = 0;
    // Where the mouse is, or null when there is none on the page.
    let mouse: { x: number; y: number } | null = null;
    // Has the page moved since the last look.
    let moved = true;

    const pick = () => {
      frame = 0;
      const scrolled = moved;
      moved = false;
      const rows = Array.from(el.children).map((row) => row.getBoundingClientRect());
      const at = mouse;
      let next = shownRow.current;
      // What is really under the mouse: the bar and anything else lying over the block do not count as the block.
      const hit = at ? document.elementFromPoint(at.x, at.y) : null;
      if (hit && el.parentElement?.contains(hit)) {
        const row = hit.closest("li");
        const under = row ? Array.from(el.children).indexOf(row) : -1;
        // Six pixels past the line before the next row takes over.
        const kept = rows[next];
        if (at && under >= 0 && under !== next && (at.y < kept.top - 6 || at.y >= kept.bottom + 6)) next = under;
      } else if (scrolled) {
        const middle = window.innerHeight / 2;
        const away = rows.map((box) => Math.abs((box.top + box.bottom) / 2 - middle));
        const nearest = away.indexOf(Math.min(...away));
        // The row in focus keeps it until another is nearer by a sixth of a row.
        if (away[next] - away[nearest] > rows[nearest].height / 6) next = nearest;
      }
      if (next === shownRow.current) return;
      shownRow.current = next;
      setOn(next);
    };
    const turn = () => {
      moved = true;
      queue();
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse = { x: event.clientX, y: event.clientY };
      queue();
    };
    const gone = () => {
      mouse = null;
    };
    // A touch means there is no mouse to follow.
    const touch = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") gone();
    };
    pick();
    window.addEventListener("scroll", turn, { passive: true });
    window.addEventListener("resize", turn);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", touch, { passive: true });
    document.documentElement.addEventListener("pointerleave", gone);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", turn);
      window.removeEventListener("resize", turn);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", touch);
      document.documentElement.removeEventListener("pointerleave", gone);
    };
  }, []);

  // Every picture is opened as soon as it arrives, so the first time one is shown it is already there.
  useEffect(() => {
    plate.current?.querySelectorAll("img").forEach((img) => {
      const open = () => void img.decode?.().catch(() => {});
      if (img.complete) open();
      else img.addEventListener("load", open, { once: true });
    });
  }, []);

  const focus = (index: number) => {
    shownRow.current = index;
    setOn(index);
  };

  const shown = works[on];

  return (
    <div className={s.stage}>
      <ol ref={list} className={s.works}>
        {works.map((work, index) => (
          <li key={work.slug}>
            <Link
              href={`/works/${work.slug}`}
              className={s.work}
              data-on={on === index}
              onFocus={() => focus(index)}
            >
              <span className={s.workNo}>{String(index + 1).padStart(2, "0")}</span>
              <span className={s.workName}>{work.short}</span>
              <span className={s.workShot}>
                <Shot work={work} sizes="100vw" />
              </span>
              <span className={s.workInfo}>
                <Logo slug={work.slug} className={s.workLogo} />
                <b>
                  {work.role}
                  {work.proof ? `. ${work.proof}` : ""}
                </b>
                {work.what}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {/* On a wide screen, one plate beside the list shows whichever project is in focus. */}
      <Link ref={plate} href={`/works/${shown.slug}`} className={s.plate} tabIndex={-1}>
        <span className={s.plateShot}>
          {works.map((work, index) => (
            <span key={work.slug} className={s.plateSheet} data-on={on === index}>
              <Shot work={work} sizes="42vw" />
            </span>
          ))}
        </span>
        <span className={s.plateInfo}>
          <span className={s.plateNo}>
            {String(on + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
            <Logo slug={shown.slug} className={s.plateLogo} />
          </span>
          <span>
            <b>
              {shown.role}
              {shown.proof ? `. ${shown.proof}` : ""}
            </b>
            {shown.what}
            <i>
              Open the case study <Arrow />
            </i>
          </span>
        </span>
      </Link>
    </div>
  );
}
