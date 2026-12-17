"use client";

import { useCallback, useEffect, useRef } from "react";
import { useMeter, useSong } from "../useSong";
import s from "./focus.module.css";

/** A row of dots that grow with the song, low notes on the left. */
export default function Meter({ dots = 12, className }: { dots?: number; className?: string }) {
  const row = useRef<HTMLSpanElement>(null);
  const { playing } = useSong();

  const draw = useCallback(
    (bins: Uint8Array) => {
      const el = row.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (let i = 0; i < el.children.length; i++) {
        // Low bands sit close together and high ones far apart, so step further each time.
        const at = Math.floor(1 + Math.pow(i / dots, 1.7) * 70);
        // Raised to a power, so a loud song still leaves room between the quiet bands and the loud ones.
        const size = 0.22 + 0.78 * Math.pow(bins[at] / 255, 1.7);
        (el.children[i] as HTMLElement).style.scale = size.toFixed(3);
      }
    },
    [dots],
  );
  useMeter(draw);

  // Back to small dots when the song stops.
  useEffect(() => {
    if (playing || !row.current) return;
    for (const dot of Array.from(row.current.children)) (dot as HTMLElement).style.scale = "";
  }, [playing]);

  return (
    <span ref={row} className={`${s.meter} ${className ?? ""}`} aria-hidden="true">
      {Array.from({ length: dots }, (_, index) => (
        <i key={index} />
      ))}
    </span>
  );
}
