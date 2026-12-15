"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Marks its box with data-seen once it has scrolled into view, so CSS can play something once. */
export default function Seen({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-seen={seen ? "" : undefined}>
      {children}
    </div>
  );
}
