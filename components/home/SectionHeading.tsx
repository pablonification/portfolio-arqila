import type { ReactNode } from "react";
import s from "./SectionHeading.module.css";

// A handwritten aside, then the heading in the poster face.
export default function SectionHeading({
  id,
  aside,
  children,
}: {
  id?: string;
  aside?: string;
  children: ReactNode;
}) {
  return (
    <div className={s.wrap}>
      {aside && <p className={`font-caveat ${s.aside}`}>{aside}</p>}
      <h2 id={id} className={`font-rubik ${s.heading}`}>
        {children}
      </h2>
    </div>
  );
}
