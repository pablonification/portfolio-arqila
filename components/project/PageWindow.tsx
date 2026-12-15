"use client";

import { useEffect, useRef } from "react";
import s from "./Story.module.css";

type Props = { src: string; alt: string; width: number; height: number; address: string };

/**
 * A browser window holding one long screenshot of the real site. The picture
 * moves up as the window crosses the screen, so scrolling past it scrolls it.
 */
export default function PageWindow({ src, alt, width, height, address }: Props) {
  const view = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const box = view.current;
    const image = picture.current;
    if (!box || !image) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = box.getBoundingClientRect();
      const travel = image.offsetHeight - box.clientHeight;
      if (travel <= 0) return;
      // 0 when the window's top reaches 70% down the screen, 1 when its bottom reaches 30%.
      const start = window.innerHeight * 0.7;
      const end = window.innerHeight * 0.3 - rect.height;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      image.style.transform = `translate3d(0, ${(-travel * progress).toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    image.addEventListener("load", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      image.removeEventListener("load", schedule);
    };
  }, []);

  return (
    <div className={s.window}>
      <div className={s.bar} aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{address}</span>
      </div>
      <div ref={view} className={s.view}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={picture} src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}
