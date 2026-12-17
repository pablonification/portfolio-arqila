import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import FitText from "../FitText";
import { me } from "../content";
import Bar from "../focus/Bar";
import Halftone from "../focus/Halftone";
import Fill from "../kit/Fill";
import Focus from "../kit/Focus";
import k from "../kit/kit.module.css";
import { around, work, type Case, type Line, type Print, type Shot } from "./cases";
import s from "./detail.module.css";

const HOME = "/v/4.1";
const two = (n: number) => String(n).padStart(2, "0");

function Arrow({ turn = 0 }: { turn?: number }) {
  return (
    <svg viewBox="0 0 20 20" className={s.arrow} style={{ rotate: `${turn}deg` }} aria-hidden="true">
      <path d="M4.5 15.5 15 5M6.5 4.5h9v9" />
    </svg>
  );
}

/** The poster name: one line on a wide screen, stacked on a phone. Each line runs edge to edge. */
function Name({ lines }: { lines: Case["lines"] }) {
  const set = (list: Line[]) =>
    list.map((line, index) => (
      <FitText key={line.text} em={line.em}>
        <Focus drift={index * 1.6}>{line.text}</Focus>
      </FitText>
    ));
  return (
    <>
      <span className={s.wide} aria-hidden="true">
        {set(lines.wide)}
      </span>
      <span className={s.tall} aria-hidden="true">
        {set(lines.tall)}
      </span>
    </>
  );
}

/** A project photo printed as halftone dots, placed so it cuts into the name. */
function Printed({ print, alt, priority }: { print: Print; alt?: string; priority?: boolean }) {
  const place = {
    "--r": print.wide.right,
    "--b": print.wide.bottom,
    "--h": print.wide.height,
    "--a": print.wide.ratio,
    "--d": print.wide.dot,
    "--tr": print.tall.right,
    "--tb": print.tall.bottom,
    "--th": print.tall.height,
    "--ta": print.tall.ratio,
    "--td": print.tall.dot,
  } as CSSProperties;
  return (
    <div className={s.print} style={place}>
      <Halftone
        photo={alt === undefined ? print.photo : { ...print.photo, alt }}
        className={s.printFill}
        priority={priority}
        sizes="(max-width: 760px) 90vw, 50vw"
        at={print.at}
        zoom={print.zoom}
        tone={print.tone}
        fade={print.fade}
      />
    </div>
  );
}

/** A screenshot shown as it is, in full colour, with its caption set like a figure in a book. */
function Figure({ shot, no, sizes, className }: { shot: Shot; no: number; sizes: string; className?: string }) {
  return (
    <figure className={`${s.figure} ${className ?? ""}`}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className={s.clean}
        style={shot.clip ? { clipPath: shot.clip } : undefined}
      />
      <figcaption>
        <span>Fig. {two(no)}</span>
        {shot.caption}
      </figcaption>
    </figure>
  );
}

export default function CasePage({ project }: { project: Case }) {
  const { index, total, previous, next } = around(project.slug);
  const card = work(project.slug);
  const { product, built } = project;
  const [live, ...more] = project.links;

  // Figures are numbered in the order they appear.
  let figure = 0;
  const no = () => ++figure;

  const facts = [
    { label: "Role", value: project.role },
    { label: "When", value: project.when },
    ...project.facts,
    ...(project.result ? [{ label: "Result", value: project.result }] : []),
  ];

  return (
    <div data-brutal="case" className={s.page}>
      <div className={k.grain} aria-hidden="true" />
      <Bar home={HOME} current="work" />

      <header className={s.cover} data-ground="blue">
        <nav className={`${s.spread} ${s.bar}`} aria-label="Case studies">
          <span className={s.count}>
            Case study {two(index + 1)} / {two(total)}
          </span>
          <Link href={`${HOME}/works/${previous.slug}`} className={s.barExtra} aria-label={`Previous case study: ${previous.name}`}>
            Previous
          </Link>
          <Link href={`${HOME}/works/${next.slug}`} aria-label={`Next case study: ${next.name}`}>
            Next <Arrow turn={45} />
          </Link>
        </nav>

        <h1 className={s.name} aria-label={project.name}>
          <Fill className={s.nameBox} max={2.1}>
            <Name lines={project.lines} />
          </Fill>
        </h1>

        <p className={s.what}>{card.what}</p>

        <Printed print={project.print} priority />
        <span className={s.tint} aria-hidden="true" />

        <div className={`${s.spread} ${s.foot}`}>
          <span>{project.role}</span>
          <span>{project.when}</span>
          {project.result ? <span>{project.result}</span> : <span>{project.facts[project.facts.length - 1].value}</span>}
          <span className={s.go}>
            <a href={live.href} target="_blank" rel="noreferrer" className={s.button}>
              {live.label} <Arrow />
            </a>
            {more.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={s.button}>
                {link.label} <Arrow />
              </a>
            ))}
          </span>
        </div>
      </header>

      <main>
        <section className={s.sheet} aria-labelledby="summary" data-ground="paper">
          <div className={`${s.spread} ${s.head}`}>
            <h2 id="summary">Summary</h2>
            <span>{project.name}</span>
          </div>
          {project.stats ? (
            <ul className={s.numbers}>
              {project.stats.map((stat) => (
                <li key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className={s.sheetGrid}>
            <p className={s.summary}>{project.summary}</p>
            <dl className={s.facts}>
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt>Stack</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
              <div>
                <dt>Links</dt>
                <dd>
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} <Arrow />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={s.plate} aria-label="The product" data-ground="ink">
          <Figure shot={project.cover} no={no()} sizes="100vw" />
        </section>

        <section className={s.problem} aria-labelledby="problem" data-ground="paper">
          <div className={`${s.spread} ${s.head}`}>
            <h2 id="problem">{project.problem.title}</h2>
          </div>
          <p className={s.statement}>{project.problem.lead}</p>
          <div className={s.columns}>
            {project.problem.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className={s.product} aria-labelledby="product" data-ground="ink">
          <div className={s.productGrid} data-tall={product.main[0].height > product.main[0].width * 1.4 || undefined}>
            <div className={s.aside}>
              <h2 id="product" className={s.title}>
                {product.title}
              </h2>
              {product.note ? <p className={s.note}>{product.note}</p> : null}
              {product.steps ? (
                <ol className={s.steps}>
                  {product.steps.map((step, at) => (
                    <li key={step.name}>
                      <span>{two(at + 1)}</span>
                      <b>{step.name}</b>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
            <div className={s.main}>
              {product.main.map((shot) => (
                <Figure key={shot.src} shot={shot} no={no()} sizes="(max-width: 760px) 100vw, 56vw" />
              ))}
            </div>
          </div>
          {product.plates?.map((shot) => <Figure key={shot.src} shot={shot} no={no()} sizes="100vw" className={s.wideFigure} />)}
          {product.cards ? (
            <div className={s.cards}>
              {product.cards.map((shot) => (
                <Figure key={shot.src} shot={shot} no={no()} sizes="(max-width: 760px) 100vw, 50vw" />
              ))}
            </div>
          ) : null}
        </section>

        <section className={s.work} aria-labelledby="built" data-ground="paper">
          <div className={s.workHead}>
            <h2 id="built" className={s.title}>
              What I built
            </h2>
            <p>
              <span>Built with</span> {project.stack.join(", ")}
            </p>
          </div>
          <ul className={s.built}>
            {built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={s.next} data-ground="blue">
        <div className={`${s.spread} ${s.head}`}>
          <h2>Next case study</h2>
          <span>
            {two(((index + 1) % total) + 1)} / {two(total)}
          </span>
        </div>
        <Link href={`${HOME}/works/${next.slug}`} className={s.nextName} aria-label={`Next case study: ${next.name}`}>
          <Fill className={s.nameBox} max={2.1}>
            <Name lines={next.lines} />
          </Fill>
        </Link>
        <Printed print={next.print} alt="" />
        <span className={s.tint} aria-hidden="true" />
        <p className={s.nextWhat}>{work(next.slug).what}</p>
        <nav className={`${s.spread} ${s.bar}`} aria-label="More work">
          <Link href={`${HOME}/works/${previous.slug}`}>
            <Arrow turn={-135} /> Previous: {work(previous.slug).short}
          </Link>
          <Link href={`${HOME}#work`}>All work</Link>
          <Link href={HOME} className={s.barExtra}>
            {me.name}
          </Link>
          <a href={`mailto:${me.email}`}>{me.email}</a>
        </nav>
      </footer>
    </div>
  );
}
