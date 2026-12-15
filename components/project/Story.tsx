import type { ReactNode } from "react";
import Image from "@/components/OptimizedImage";
import PageWindow from "./PageWindow";
import Seen from "./Seen";
import Statement from "./Statement";
import StickerPile from "./StickerPile";
import type { Story as StoryData } from "./story-data";
import s from "./Story.module.css";

// A handwritten note with an arrow. These stand in for section headings.
function Note({ children, aside }: { children: ReactNode; aside?: string }) {
  return (
    <h2 className={`font-caveat ${s.note}`}>
      <span>
        {children}
        {aside ? <em> {aside}</em> : null}
      </span>
      <svg viewBox="0 0 60 48" aria-hidden="true">
        <path d="M4 7c18-4 41 3 46 31" />
        <path d="M38 29l12 10 6-15" />
      </svg>
    </h2>
  );
}

// The dashed trail behind the steps: a wave that dips at every other stop.
function trail(count: number) {
  const points = Array.from({ length: count }, (_, i) => ({
    x: ((i + 0.5) / count) * 1000,
    y: i % 2 ? 72 : 30,
  }));
  let d = `M-30 ${points[0].y + 22}`;
  let previous = { x: -30, y: points[0].y + 22 };
  for (const point of [...points, { x: 1030, y: points[count - 1].y + 16 }]) {
    const bend = (point.x - previous.x) / 2;
    d += ` C${previous.x + bend} ${previous.y} ${point.x - bend} ${point.y} ${point.x} ${point.y}`;
    previous = point;
  }
  return d;
}

export default function Story({ story }: { story: StoryData }) {
  const { problem, steps, gallery, fullPage, built, extras, stack, stackAside } = story;
  const lede = problem.highlight ?? problem.paragraphs[0];
  const rest = problem.highlight ? problem.paragraphs : problem.paragraphs.slice(1);

  return (
    <div className={s.story}>
      <section className={s.problem}>
        <Note>{problem.heading}</Note>
        <Statement text={lede} className={s.reveal} textClassName={s.statement} />
        {rest.length ? (
          <div className={s.slip}>
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
      </section>

      {steps ? (
        <section className={s.journey}>
          <Note aside={steps.aside}>{steps.heading}</Note>
          <Seen className={s.trail}>
            <svg className={s.path} viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
              <path d={trail(steps.items.length)} />
            </svg>
            <ol>
              {steps.items.map((step, index) => (
                <li key={step.title} className={s.stop} style={{ "--i": index } as React.CSSProperties}>
                  <span className="font-caveat" aria-hidden="true">
                    {index + 1}
                  </span>
                  <b>{step.title}</b>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </Seen>
        </section>
      ) : null}

      {gallery.length || fullPage ? (
        <section className={s.look}>
          <Note>A closer look</Note>
          {gallery.length ? (
            <div className={s.reel}>
              <div className={s.film} tabIndex={0} role="group" aria-label="Screens from the project">
                <ul className={s.frames}>
                  {gallery.map((image) => (
                    <li key={image.src} className={s.cell}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(max-width: 899px) 80vw, 46vw"
                      />
                      {image.note ? <p className={`font-serif ${s.print}`}>{image.note}</p> : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
          {fullPage ? (
            <div className={s.whole}>
              <p className={`font-caveat ${s.aside}`}>the whole page, top to bottom</p>
              <PageWindow {...fullPage} />
            </div>
          ) : null}
        </section>
      ) : null}

      {extras.map((extra) => (
        <section key={extra.heading}>
          <Note aside={extra.aside}>{extra.heading}</Note>
          {extra.content}
        </section>
      ))}

      <section className={s.desk}>
        <div className={s.sheet}>
          <Note>What I built</Note>
          <ul className={s.checks}>
            {built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={s.tools}>
          <Note aside={stackAside}>Built with</Note>
          <StickerPile items={stack} />
        </div>
      </section>
    </div>
  );
}
