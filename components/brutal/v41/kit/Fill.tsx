"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import k from "./kit.module.css";

/** Stretches what is inside to the full height of the box, up to `max` times. */
export default function Fill({ children, className, max = 1.7 }: { children: ReactNode; className?: string; max?: number }) {
  const box = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = box.current;
    const inner = el?.firstElementChild as HTMLElement | null;
    if (!el || !inner) return;
    const fit = () => {
      const height = inner.offsetHeight;
      if (!height) return;
      const stretch = Math.min(max, Math.max(1, el.clientHeight / height)).toFixed(3);
      inner.style.scale = `1 ${stretch}`;
      // What is inside can read how far it was stretched, to undo it for a photo.
      inner.style.setProperty("--fill", stretch);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [max]);

  return (
    <div ref={box} className={`${k.fill} ${className ?? ""}`}>
      <div className={k.fillInner}>{children}</div>
    </div>
  );
}
