"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import s from "./board.module.css";

/** A tile with a blue pane held over the photo. The pane follows the mouse. */
export default function Pane({ children, className }: { children: ReactNode; className?: string }) {
  const tile = useRef<HTMLDivElement>(null);
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const el = tile.current;
    if (!el || event.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--px", `${(((event.clientX - box.left) / box.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--py", `${(((event.clientY - box.top) / box.height) * 100).toFixed(1)}%`);
  };
  return (
    <div ref={tile} className={className} onPointerMove={move}>
      {children}
      <span className={s.pane} aria-hidden="true" />
    </div>
  );
}
