import type { Metadata } from "next";
import { shareCard } from "@/lib/share-card";
import ProjectPage, { StackImage, type Project } from "@/components/project/ProjectPage";

export const metadata: Metadata = {
  title: "Taleka",
  description:
    "A mobile app that helps keep the Semai language alive, with elder voices, community stories, and an AI coach for learners.",
  ...shareCard("taleka"),
};

// Keep the paths as full strings: the image optimizer finds files by scanning for them.
const tech = (name: string, src: string) => ({
  name,
  icon: <StackImage src={src} />,
});

const project: Project = {
  slug: "taleka",
  title: "Taleka",
  subtitle:
    "A mobile app that helps keep the Semai language alive, with elder voices, community stories, and an AI coach for learners.",
  scribble: "every story keeps a language alive",
  award: { place: "1st", title: "Champion" },
  facts: [
    { label: "My role", value: "Full Stack Developer" },
    { label: "Built at", value: "BorNEO HackWknd 2026" },
    { label: "Kind", value: "Mobile app" },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/pablonification/taleka", kind: "github" },
  ],
  cover: {
    src: "/taleka-cover.png",
    alt: "Taleka AI companion, welcome screen, Elder Studio, and story dashboard",
    width: 3840,
    height: 1632,
  },
  shots: [
    {
      src: "/taleka-card1.png",
      alt: "Taleka welcome screen on a handheld phone",
      width: 1254,
      height: 1254,
      note: "where it starts",
    },
    {
      src: "/taleka-card2.png",
      alt: "Taleka community stories and reading dashboard",
      width: 1254,
      height: 1254,
      note: "this week's top tales",
    },
  ],
  stats: [
    { value: "103", label: "teams" },
    { value: "7", label: "ASEAN countries" },
  ],
  problem: {
    highlight:
      "Semai has limited digital learning resources and support in mainstream language tools.",
    paragraphs: [
      "Preserving it means giving community elders a way to share their voices and helping learners practice with language the community can verify.",
      "Taleka connects both sides in one mobile platform.",
    ],
  },
  steps: {
    heading: "How it works",
    aside: "(one story's journey)",
    items: [
      { title: "An elder records", text: "A story, told out loud in Elder Studio." },
      { title: "Voice becomes text", text: "Elder Studio transcribes the spoken Semai." },
      { title: "The elder checks it", text: "Reviewed against a curated lexicon." },
      { title: "It becomes a story", text: "Verified recordings turn into illustrated stories." },
      { title: "Learners practice", text: "Vocabulary, learning games, and a grounded AI Coach." },
    ],
  },
  built: {
    roles: ["Full Stack Developer"],
    items: [
      "Building the mobile-first experience with Ionic, React, and Capacitor",
      "Connecting Elder Studio voice recordings to OmniASR transcription and lexicon-based review",
      "Grounding translation and AI coaching in verified Semai vocabulary and sentence examples",
      "Turning verified recordings into illustrated stories and supporting vocabulary practice and learning games",
      "Integrating Supabase for authentication, recording storage, and learner progress",
    ],
  },
  stackAside: "(a lot)",
  stack: [
    tech("Ionic", "/tech/ionic.png"),
    tech("React", "/tech/react.png"),
    tech("Capacitor", "/tech/capacitor.png"),
    tech("TypeScript", "/tech/typescript.png"),
    tech("Vite", "/tech/vite.svg"),
    tech("Tailwind CSS", "/tech/tailwind.png"),
    tech("Zustand", "/tech/zustand.svg"),
    tech("Supabase", "/tech/supabase.svg"),
    tech("PostgreSQL", "/tech/postgresql.png"),
    tech("Node.js", "/tech/nodejs.svg"),
    tech("Deno", "/tech/deno.svg"),
    tech("OmniASR", "/tech/meta.svg"),
    tech("Hugging Face", "/tech/huggingface.svg"),
    tech("Claude Agent SDK", "/tech/claude.png"),
    tech("Gemini", "/tech/gemini.png"),
    tech("Cerebras", "/tech/cerebras.png"),
    tech("OpenRouter", "/tech/openrouter.png"),
    tech("GPT Image 2", "/tech/openai-standard.png"),
    tech("Vitest", "/tech/vitest.svg"),
  ],
  next: {
    slug: "gep2025",
    title: "GEP 2025",
    image: { src: "/gep-cover.webp", alt: "", width: 9312, height: 3957 },
  },
};

export default function TalekaPage() {
  return <ProjectPage project={project} />;
}
