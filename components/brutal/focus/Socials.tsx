import { links } from "../content";
import Mark from "./Mark";

/** The social links, each with its logo in front of its name. */
export default function Socials() {
  return (
    <>
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
          <Mark name={link.label} />
          {link.label}
        </a>
      ))}
    </>
  );
}
