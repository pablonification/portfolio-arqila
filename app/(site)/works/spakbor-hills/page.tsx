import type { Metadata } from "next";
import { shareCard } from "@/lib/share-card";
import StackIcon from "tech-stack-icons";
import ProjectPage, { StackImage, type Project } from "@/components/project/ProjectPage";

export const metadata: Metadata = {
  title: "Spakbor Hills",
  description:
    "A farming life simulation game inspired by Stardew Valley, built with Java.",
  ...shareCard("spakbor-hills"),
};

const icon = (name: string) => <StackIcon name={name} />;

const project: Project = {
  slug: "spakbor-hills",
  title: "Spakbor Hills",
  titleScale: 0.64,
  subtitle: "A farming life simulation game inspired by Stardew Valley, built with Java.",
  scribble: "farm life, in pixels",
  facts: [
    { label: "My role", value: "Game Developer" },
    { label: "Kind", value: "2D game" },
  ],
  links: [
    {
      label: "GitHub",
      href: "https://github.com/pablonification/repository-tugas-besar-oop-2025",
      kind: "github",
    },
    {
      label: "Try the game",
      href: "https://github.com/pablonification/repository-tugas-besar-oop-2025/releases",
      kind: "live",
    },
  ],
  cover: {
    src: "/spakbor-slug.webp",
    alt: "Spakbor Hills gameplay: the player stands next to a stack of chests, with a pond above and a status bar showing time, date, weather, and energy",
    width: 4506,
    height: 2526,
  },
  shots: [
    {
      src: "/spakbor-card1.webp",
      alt: "Spakbor Hills title screen with a pixel sky, green hills, and a menu to start or load a game",
      width: 1056,
      height: 790,
      note: "the title screen",
      cutout: true,
    },
    {
      src: "/spakbor-card2.webp",
      alt: "The player holding a hoe on a grassy field next to a large pond",
      width: 1070,
      height: 753,
      note: "day 1, spring, already raining",
      cutout: true,
    },
  ],
  gallery: [
    {
      src: "/spakbor-1.webp",
      alt: "Spakbor Hills title screen",
      width: 4983,
      height: 2784,
      note: "the title screen",
    },
    {
      src: "/spakbor-4.webp",
      alt: "The inventory open over the farm",
      width: 4506,
      height: 2526,
      note: "the inventory",
    },
    {
      src: "/spakbor-7.webp",
      alt: "The player next to the pond",
      width: 4506,
      height: 2526,
      note: "the pond",
    },
    {
      src: "/spakbor-9.webp",
      alt: "The shop menu with a list of things to buy",
      width: 4506,
      height: 2526,
      note: "the shop",
    },
    {
      src: "/spakbor-10.webp",
      alt: "A conversation with a villager named Emily",
      width: 4506,
      height: 2526,
      note: "talking to Emily",
    },
  ],
  problem: {
    highlight:
      "The hard part was getting the charm and depth of a simulation game into an engine built from scratch, with no popular game framework or engine.",
    paragraphs: [
      "Spakbor Hills is a 2D farming and life sim. I wanted it to feel immersive and a little nostalgic.",
      "It started as a way to dig into object-oriented design, event-based gameplay, and pixel-style UI, using only native Java tools.",
    ],
  },
  steps: {
    heading: "How it plays",
    aside: "(life on the farm)",
    items: [
      { title: "Grow crops", text: "Plant them and look after your farm." },
      { title: "Explore nature", text: "Walk around and see what is out there." },
      { title: "Meet the characters", text: "Talk to the people who live in the game." },
      { title: "Watch the clock", text: "Time keeps moving, and day turns into night." },
      { title: "Ride the seasons", text: "The seasons change as the days go by." },
    ],
  },
  built: {
    roles: ["Game Developer"],
    items: [
      "Designing game systems like time cycles, player stats, and planting",
      "Building the day-night system and the changing seasons",
      "Making the UI with Java Swing",
      "Managing assets and animations for characters and objects",
      "Structuring the code with Gradle and object-oriented principles",
      "Debugging player interactions, collision, and event triggers",
    ],
  },
  stack: [
    { name: "Java", icon: icon("java") },
    { name: "Java Swing", icon: icon("java") },
    { name: "SLF4J", icon: icon("java") },
    { name: "GSON", icon: icon("google") },
    { name: "JUnit", icon: <StackImage src="/junit.webp" /> },
  ],
  next: {
    slug: "ganesa-space",
    title: "Ganesa Space",
    image: { src: "/ganesa-space-cover.png", alt: "", width: 1942, height: 809 },
  },
};

export default function SpakborHillsPage() {
  return <ProjectPage project={project} />;
}
