import k from "./kit.module.css";

/**
 * Filters the type borrows (an upward smear, a rough photocopied edge) and the
 * blue-ink print the screenshots borrow.
 */
export default function Filters() {
  return (
    <svg className={k.defs} aria-hidden="true">
      <filter id="smear-y" x="-10%" width="120%" y="-40%" height="180%" primitiveUnits="objectBoundingBox">
        <feGaussianBlur stdDeviation="0 0.013" />
      </filter>
      <filter id="rough" x="-5%" width="110%" y="-5%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02 0.11" numOctaves="2" seed="11" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      {/* Blue ink on white paper: the dark parts of a photo turn blue. */}
      <filter id="duo-ink" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.07 1" />
          <feFuncG type="table" tableValues="0.19 1" />
          <feFuncB type="table" tableValues="1 1" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}
