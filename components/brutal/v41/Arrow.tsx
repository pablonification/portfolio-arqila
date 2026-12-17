/** An up-right arrow drawn to sit with heavy type. Sized by the text around it. */
export default function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="square"
      style={{ width: "0.72em", height: "0.72em", display: "inline-block", flex: "none" }}
    >
      <path d="M4.5 15.5 15 5M6.5 4.5h9v9" />
    </svg>
  );
}
