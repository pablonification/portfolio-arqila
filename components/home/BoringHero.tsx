import BoringSwitch from "./BoringSwitch";
import s from "./Boring.module.css";

const links = [
  { label: "Resume", href: "/portfolio.pdf" },
  { label: "GitHub", href: "https://github.com/pablonification" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arqila-surya-putra/" },
  { label: "Email", href: "mailto:arqilasp@gmail.com" },
];

/** The hero with everything taken off: a name, one line, and where to find me. */
export default function BoringHero() {
  return (
    <div className={s.plain} data-mode="boring">
      <div className={`paper-card ${s.card}`}>
        <div className={s.words}>
          <h1 className={s.name}>Arqila Surya Putra</h1>
          <p className={s.blurb}>
            Just a tech nerd who loves problem-solving, optimizing systems, and
            learning new things.
          </p>
          <ul className={s.links}>
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {link.label}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <BoringSwitch />
      </div>
    </div>
  );
}
