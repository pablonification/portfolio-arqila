"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import s from "./FitText.module.css";

/**
 * One line of type sized so it runs edge to edge of its box, like a poster
 * headline. `em` is the line's rough width in ems: it sets the size before
 * the script runs, so nothing jumps when the real measurement lands.
 */
export default function FitText({
  children,
  em,
  className,
}: {
  children: ReactNode;
  em: number;
  className?: string;
}) {
  const line = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = line.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const natural = el.getBoundingClientRect().width;
      if (natural > 0) el.style.fontSize = `${(box.clientWidth / natural) * 100}px`;
    };
    fit();
    document.fonts.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <span className={`${s.box} ${className ?? ""}`}>
      <span ref={line} className={s.line} style={{ fontSize: `calc(100cqw / ${em})` }}>
        {children}
      </span>
    </span>
  );
}
