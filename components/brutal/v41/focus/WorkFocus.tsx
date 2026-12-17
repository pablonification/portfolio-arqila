"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import Arrow from "../Arrow";
import { works, type Work } from "../content";
import k from "../kit/kit.module.css";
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
 * The work list. Only one row is in focus at a time: the one under the mouse,
 * or, with no mouse, the one nearest the middle of the screen.
 */
export default function WorkFocus() {
  const list = useRef<HTMLOListElement>(null);
  const hovering = useRef(false);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let frame = 0;
    const pick = () => {
      frame = 0;
      if (hovering.current) return;
      const middle = window.innerHeight / 2;
      let best = 0;
      let nearest = Infinity;
      Array.from(el.children).forEach((row, index) => {
        const box = row.getBoundingClientRect();
        const distance = Math.abs((box.top + box.bottom) / 2 - middle);
        if (distance < nearest) {
          nearest = distance;
          best = index;
        }
      });
      setOn(best);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  const shown = works[on];

  return (
    <div className={s.stage}>
      <ol
        ref={list}
        className={s.works}
        onPointerLeave={() => {
          hovering.current = false;
        }}
      >
        {works.map((work, index) => (
          <li key={work.slug}>
            <Link
              href={`/v/4.1/works/${work.slug}`}
              className={s.work}
              data-on={on === index}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                hovering.current = true;
                setOn(index);
              }}
              onFocus={() => setOn(index)}
            >
              <span className={s.workNo}>{String(index + 1).padStart(2, "0")}</span>
              <span className={s.workName}>{work.short}</span>
              <span className={s.workShot}>
                <Shot work={work} sizes="100vw" />
              </span>
              <span className={s.workInfo}>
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
      <Link href={`/v/4.1/works/${shown.slug}`} className={s.plate} tabIndex={-1}>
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
