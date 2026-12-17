import manifest from "@/lib/image-manifest.json";

const images: Record<string, { src: string }> = manifest;

/** The optimised file for a public image, for places that need a plain URL (a CSS background). Server components only. */
export const optimized = (src: string) => images[src]?.src ?? src;
