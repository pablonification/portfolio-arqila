"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import Star from "../Star";
import { works } from "../content";
import s from "./paper.module.css";

/** The six projects as an index. Pointing at a name puts its picture in the frame. */
export default function WorkIndex() {
  const [active, setActive] = useState(0);
  const shown = works[active];

  return (
    <div className={s.index}>
      <div className={s.preview} aria-hidden="true">
        <div className={s.frame}>
          {works.map((work, index) => (
            <Image
              key={work.slug}
              src={work.image.src}
              alt=""
              width={work.image.width}
              height={work.image.height}
              sizes="(max-width: 799px) 1px, 38vw"
              priority={index === 0}
              data-on={index === active}
              style={{ objectPosition: work.image.position, aspectRatio: "auto" }}
            />
          ))}
        </div>
        <p className={s.note}>
          <span>{shown.role}</span>
          {shown.proof && <span>{shown.proof}</span>}
        </p>
      </div>

      <ol className={s.rows}>
        {works.map((work, index) => (
          <li key={work.slug}>
            <Link
              href={`/works/${work.slug}`}
              className={s.row}
              data-on={index === active}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className={s.num}>
                {index === active ? <Star className={s.mark} /> : String(index + 1).padStart(2, "0")}
              </span>
              <span className={s.title}>{work.short}</span>
              <span className={s.blurb}>{work.what}</span>
              <span className={s.shot}>
                <Image
                  src={work.image.src}
                  alt=""
                  width={work.image.width}
                  height={work.image.height}
                  sizes="(max-width: 799px) 92vw, 1px"
                  style={{ objectPosition: work.image.position, aspectRatio: "auto" }}
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
