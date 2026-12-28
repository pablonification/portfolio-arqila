import type { Metadata } from "next";
import { shareCard } from "@/lib/share-card";
import StackIcon from "tech-stack-icons";
import ProjectPage, { StackImage, type Project } from "@/components/project/ProjectPage";
import { ganesaSpace } from "@/lib/ganesa-space";
import { ganesaSpaceMockups } from "@/lib/ganesa-space-mockups";

export const metadata: Metadata = {
  title: "Ganesa Space",
  description:
    "A community platform for ITB students, with anonymous posts, AnonChat matchmaking, a token wallet, and DelVote community moderation.",
  ...shareCard("ganesa-space"),
};

const icon = (name: string, stackIcon: string) => ({
  name,
  icon: <StackIcon name={stackIcon} />,
});

// Keep the paths as full strings: the image optimizer finds files by scanning for them.
const image = (name: string, src: string) => ({
  name,
  icon: <StackImage src={src} />,
});

const project: Project = {
  slug: "ganesa-space",
  title: "Ganesa Space",
  titleScale: 0.62,
  subtitle:
    "A community platform for ITB students, with anonymous posts, AnonChat matchmaking, a token wallet, and DelVote community moderation.",
  scribble: "say it without your name on it",
  facts: [
    { label: "My role", value: "Founder, Full-Stack Developer" },
    { label: "Made for", value: "ITB students" },
  ],
  links: [{ label: "Live platform", href: ganesaSpace.url, kind: "live" }],
  cover: {
    src: "/ganesa-space-cover.png",
    alt: "Ganesa Space dashboard and anonymous posting interface",
    width: 1942,
    height: 809,
  },
  shots: [
    {
      src: "/ganesa-space-partnership.png",
      alt: "Ganesa Space partnership website on desktop",
      width: 1448,
      height: 1086,
      clipPath: ganesaSpaceMockups.desktop,
      note: "the partnership site",
    },
    {
      src: "/ganesa-space-dashboard.png",
      alt: "Ganesa Space mobile dashboard with menfess, AnonChat, and token wallet",
      width: 1527,
      height: 1030,
      clipPath: ganesaSpaceMockups.mobile,
      note: "menfess, AnonChat, wallet",
    },
  ],
  stats: [
    { value: "2,800+", label: "active users" },
    { value: "269K+", label: "events in 3 months" },
    { value: "2M+", label: "weekly X impressions" },
  ],
  problem: {
    heading: "The idea",
    highlight: "Ganesa Space brings community products for ITB students into one place.",
    paragraphs: [
      "Students can publish anonymous posts to X and Instagram, and AnonChat connects them through anonymous matchmaking and realtime conversations.",
      "Users stay anonymous to each other. The platform can still trace a post when moderation needs it.",
    ],
  },
  steps: {
    heading: "What's inside",
    items: [
      { title: "Anonymous posts", text: "Published to X and Instagram." },
      { title: "AnonChat", text: "Anonymous matchmaking and realtime chats." },
      { title: "Token wallet", text: "Paid features, top-ups, and redeemable codes." },
      { title: "Missions and streaks", text: "Rewards for coming back." },
      { title: "DelVote", text: "The community votes to remove posts, next to identity checks and admin moderation." },
    ],
  },
  built: {
    roles: ["Founder", "Full-Stack Developer"],
    items: [
      "Built the PostgreSQL setup behind it with Row-Level Security, indexing, and Supabase migrations. It held up through 60,000+ page views.",
      "Automated up to 100 menfess deliveries a day with cron, webhooks, IFTTT pipelines, and job queues that retry. That removed about 14 hours of manual posting a week, with 99% delivered on time.",
      "Integrated the Xendit gateway for 170+ transactions a month, using idempotent webhooks, state machines, and signature verification. 99.5% reconciliation, zero duplicate charges.",
      "Cut deploys to under 5 minutes by running the VPS with Coolify, Docker, and GitHub Actions.",
    ],
  },
  stack: [
    icon("React", "react"),
    image("Next.js", "/tech/nextjs.svg"),
    icon("TypeScript", "typescript"),
    icon("Tailwind CSS", "tailwindcss"),
    icon("Go", "go"),
    icon("PostgreSQL", "postgresql"),
    image("River", "/tech/river.png"),
    image("Centrifugo", "/tech/centrifugo.svg"),
    icon("Node.js", "nodejs"),
    image("Baileys", "/tech/baileys.png"),
    image("OpenAPI", "/tech/openapi.png"),
    icon("Cloudflare R2", "cloudflare"),
    icon("Docker", "docker"),
    image("Nginx", "/tech/nginx.svg"),
    image("PostHog", "/tech/posthog.svg"),
    icon("Resend", "resend"),
    image("Mayar", "/tech/mayar.png"),
  ],
  next: {
    slug: "taleka",
    title: "Taleka",
    image: { src: "/taleka-cover.png", alt: "", width: 3840, height: 1632 },
  },
};

export default function GanesaSpacePage() {
  return <ProjectPage project={project} />;
}
