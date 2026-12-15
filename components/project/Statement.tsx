"use client";

import ScrollReveal from "@/components/reactbits/ScrollReveal";

/** The opening line. Its words fill in as the page scrolls. */
export default function Statement({
  text,
  className,
  textClassName,
}: {
  text: string;
  className?: string;
  textClassName?: string;
}) {
  return (
    <ScrollReveal
      baseOpacity={0.16}
      baseRotation={0}
      enableBlur={false}
      highlightColor="var(--accent)"
      containerClassName={className}
      textClassName={textClassName}
      wordAnimationEnd="center center"
    >
      {text}
    </ScrollReveal>
  );
}
