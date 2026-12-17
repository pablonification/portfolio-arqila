import { STAR } from "./content";

/** The five-point star from the poster. Takes its colour from the text around it. */
export default function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 97" className={className} aria-hidden="true" fill="currentColor">
      <path d={STAR} />
    </svg>
  );
}
