import type { CSSProperties } from "react";
import Focus from "../kit/Focus";
import s from "./stack.module.css";

/** One poster line and its width in ems, measured from the typeface. */
export type Line = { text: string; em: number };

/**
 * A block of poster lines, flush left. All lines are one size, and the block
 * grows until its widest line reaches the right edge. Three ways to change that:
 *
 * - `fill`: the block also stops growing when the lines reach the top of the box.
 * - `justify`: every line gets its own size, so each one runs edge to edge.
 * - `stretch`: the lines are pulled taller until they fill the height of the
 *   box, up to that many times their own height. They stand on the bottom edge.
 *
 * `em` is each line's width in ems, so the size is right from the first paint
 * and no script has to correct it. The block is hidden from screen readers:
 * whatever holds it carries the words as a label.
 */
export default function Stack({
  lines,
  fill = false,
  justify = false,
  stretch,
  leading = 0.8,
  className,
}: {
  lines: Line[];
  fill?: boolean;
  justify?: boolean;
  stretch?: number;
  leading?: number;
  className?: string;
}) {
  const widest = Math.max(...lines.map((line) => line.em));
  // How tall the block is next to its width, before any stretching.
  const tall = justify ? lines.reduce((sum, line) => sum + leading / line.em, 0) : (lines.length * leading) / widest;
  const set = { "--em": widest, "--lead": leading, "--rows": lines.length * leading, "--tall": tall.toFixed(4), "--max": stretch } as CSSProperties;
  return (
    <span className={`${s.box} ${className ?? ""}`} data-fill={fill || undefined} data-stretch={stretch ? true : undefined} style={set} aria-hidden="true">
      <span className={s.set}>
        {lines.map((line, index) => (
          <span key={line.text} className={s.row} style={justify ? ({ "--em": line.em } as CSSProperties) : undefined}>
            <Focus drift={index * 1.6} hits={false}>{line.text}</Focus>
          </span>
        ))}
      </span>
    </span>
  );
}
