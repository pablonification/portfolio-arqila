// Each project page gets its own colours, taken from the project itself.
// DynamicGradient paints `bg` behind the whole page; the page reads the rest.
export type ProjectLogo = {
  src: string;
  width: number;
  height: number;
  /** For a logo with its own solid background: shown as a rounded app icon. */
  plate?: boolean;
};

export type ProjectTheme = {
  logo: ProjectLogo;
  /** Page background, top to bottom. */
  bg: [string, string];
  /** The one loud colour: numbers, checks, the award. */
  accent: string;
  /** Text. */
  ink: string;
  /** Softer text for long paragraphs. */
  body: string;
  /** Tickets, frames and other paper things. */
  paper: string;
  /** Dashed dividers. */
  line: string;
  /** Highlighter pen. */
  mark: string;
  /** The surface the page is printed on. Every one also gets paper grain. */
  texture: "dots" | "pixels" | "grid" | "confetti" | "waves" | "tread";
};

export const projectThemes = {
  "ganesa-space": {
    logo: { src: "/ganesa-space-logo-transparent.png", width: 500, height: 500 },
    bg: ["#EEF4FF", "#BCD7FF"],
    accent: "#1F6FEB",
    ink: "#0B1B3A",
    body: "#33415E",
    paper: "#FFFFFF",
    line: "#A9C4EE",
    mark: "#FFE27A",
    texture: "grid",
  },
  taleka: {
    logo: { src: "/taleka-logo.png", width: 1024, height: 1024, plate: true },
    bg: ["#FBF1DC", "#F7D8C6"],
    accent: "#C7372C",
    ink: "#1D1410",
    body: "#43342B",
    paper: "#FFFBF2",
    line: "#E0C3A6",
    mark: "#FFD86B",
    texture: "dots",
  },
  gep2025: {
    logo: { src: "/ludic-black.svg", width: 96, height: 51 },
    bg: ["#FFF3B8", "#BFD6FF"],
    accent: "#1E3FCF",
    ink: "#101A4A",
    body: "#333C66",
    paper: "#FFFDF3",
    line: "#C9C28A",
    mark: "#FFB8A8",
    texture: "confetti",
  },
  "8ehradioitb": {
    logo: { src: "/8eh.webp", width: 1000, height: 1000 },
    bg: ["#FFF4E2", "#FAD7AE"],
    accent: "#E5482F",
    ink: "#2A1408",
    body: "#4F3526",
    paper: "#FFFAF0",
    line: "#E8C79C",
    mark: "#FFD27A",
    texture: "waves",
  },
  "meddocs-wjc": {
    logo: { src: "/meddocs.webp", width: 1000, height: 1000 },
    bg: ["#F2F1EE", "#D6D5D1"],
    accent: "#D2382B",
    ink: "#121212",
    body: "#3D3D3D",
    paper: "#FFFFFF",
    line: "#C4C2BC",
    mark: "#FFC9C2",
    texture: "tread",
  },
  "spakbor-hills": {
    logo: { src: "/spakbor.webp", width: 1000, height: 1000 },
    bg: ["#F7E9C9", "#E9C98F"],
    accent: "#1B7F73",
    ink: "#3B2410",
    body: "#5A3F26",
    paper: "#FFF8E6",
    line: "#D4B27A",
    mark: "#BFE8D6",
    texture: "pixels",
  },
} satisfies Record<string, ProjectTheme>;

export type ProjectSlug = keyof typeof projectThemes;

/** Background colours for a path, or null when the page uses the site default. */
export function pageBackground(pathname: string | null): [string, string] | null {
  const slug = pathname?.match(/^\/works\/([^/]+)/)?.[1];
  return slug && slug in projectThemes ? projectThemes[slug as ProjectSlug].bg : null;
}
