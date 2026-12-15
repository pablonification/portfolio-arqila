"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import s from "./Story.module.css";

// A fixed, uneven set of tilts so the pile looks tossed but never changes between visits.
const TILTS = [-5, 3, -2, 6, -4, 2, 5, -6, 1, -3, 4, -1];

/** The tools as a pile of stickers. With a mouse they can be picked up and moved around. */
export default function StickerPile({ items }: { items: { name: string; icon: ReactNode }[] }) {
  const pile = useRef<HTMLUListElement>(null);
  const [movable, setMovable] = useState(false);

  // Dragging would get in the way of scrolling with a finger.
  useEffect(() => setMovable(window.matchMedia("(hover: hover) and (pointer: fine)").matches), []);

  return (
    <ul ref={pile} className={s.pile} data-movable={movable ? "" : undefined}>
      {items.map((item, index) => (
        <motion.li
          key={item.name}
          className={s.sticker}
          style={{ rotate: TILTS[index % TILTS.length] }}
          drag={movable}
          dragConstraints={pile}
          dragElastic={0.25}
          dragTransition={{ power: 0.15, timeConstant: 180 }}
          whileHover={movable ? { scale: 1.06, rotate: 0 } : undefined}
          whileDrag={{ scale: 1.12, rotate: 0, zIndex: 5 }}
        >
          {item.icon}
          {item.name}
        </motion.li>
      ))}
    </ul>
  );
}
