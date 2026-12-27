import type { Metadata } from "next";
import { shareCard } from "@/lib/share-card";
import StackIcon from "tech-stack-icons";
import ProjectPage, { StackImage, type Project } from "@/components/project/ProjectPage";

export const metadata: Metadata = {
  title: "8EH Radio ITB",
  description: "A radio streaming and content site for ITB students.",
  ...shareCard("8ehradioitb"),
};

const tech = (name: string, icon: string) => ({
  name,
  icon: <StackIcon name={icon} />,
});

const project: Project = {
  slug: "8ehradioitb",
  title: "8EH Radio ITB",
  titleScale: 0.6,
  subtitle: "A radio streaming and content site for ITB students.",
  scribble: "on air",
  facts: [
    { label: "My role", value: "Project Manager, Full Stack Developer" },
    { label: "Built for", value: "A campus student radio station" },
    { label: "Kind", value: "Website and admin dashboard" },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/pablonification/8ehradioitb/", kind: "github" },
    { label: "Live demo", href: "https://8ehradioitb.com/", kind: "live" },
  ],
  cover: {
    src: "/8eh-slug.webp",
    alt: "8EH Radio ITB home page in a desktop browser and on a phone, with a big retro radio",
    width: 3104,
    height: 1319,
  },
  shots: [
    {
      src: "/8eh-card1.webp",
      alt: "A hand holding a phone that shows the 8EH Radio ITB home page",
      width: 966,
      height: 810,
      note: "listen from your phone",
      cutout: true,
    },
    {
      src: "/8eh-card2.webp",
      alt: "8EH Radio ITB home page in a desktop browser, with the Listen and Join buttons",
      width: 1399,
      height: 832,
      note: "that radio up top",
      cutout: true,
    },
  ],
  gallery: [
    {
      src: "/8eh-slug2.webp",
      alt: "8EH Radio ITB podcast and home pages next to the studio dashboard",
      width: 3104,
      height: 1319,
      note: "the site, and the studio dashboard behind it",
    },
    {
      src: "/8eh-slug3.webp",
      alt: "Five 8EH Radio ITB pages on phones",
      width: 3104,
      height: 1319,
      note: "the same pages on a phone",
    },
  ],
  fullPage: {
    src: "/pages/8eh.webp",
    alt: "The 8EH Radio ITB home page from top to bottom",
    width: 1400,
    height: 3808,
  },
  problem: {
    highlight:
      "The old WordPress site was painfully slow and outdated, and listeners were tuning out.",
    paragraphs: [
      "8EH makes live broadcasts, podcasts, blogs, and music charts. But the site had long loading times, broken links, missing assets, a confusing layout, and a radio stream that would not play on some devices.",
      "So we redesigned and rebuilt it from scratch. The goal was to get 8EH back in shape online, make the site easy to use, and give media partners and client agencies a better look at the station.",
    ],
  },
  steps: {
    heading: "How it works",
    aside: "(both sides of the site)",
    items: [
      { title: "Listeners tune in", text: "The live radio plays right on the site." },
      { title: "There's more inside", text: "Podcasts, a blog, and music charts." },
      { title: "The team logs in", text: "A custom admin dashboard that works across devices." },
      {
        title: "They keep it fresh",
        text: "Podcasts, blog posts, announcer profiles, and partner content.",
      },
      { title: "No tech skills needed", text: "The operations team runs it all on their own." },
    ],
  },
  built: {
    roles: ["Project Manager", "Full Stack Developer"],
    items: [
      "Leading the full redesign and the move from WordPress to Next.js",
      "Redesigning the information architecture and site layout",
      "Rebuilding the whole platform with React and Next.js",
      "Adding CMS-like features with Markdown and Remark GFM to make content easier to write",
      "Integrating podcast audio streams, blog publishing, music chart updates, and announcer profiles",
      "Setting up scalable asset management with Cloudinary and Cloudflare R2",
      "Deploying and tuning the site for fast load speeds and mobile screens",
    ],
  },
  stack: [
    tech("React", "react"),
    { name: "Next.js", icon: <StackImage src="/tech/nextjs.svg" /> },
    tech("Tailwind CSS", "tailwindcss"),
    tech("MongoDB", "mongodb"),
    tech("Node.js", "nodejs"),
    tech("Cloudinary", "cloudinary"),
    { name: "Cloudflare R2", icon: <StackImage src="/cloudflare.svg" /> },
    tech("Remark.js", "markdown"),
    tech("JavaScript", "js"),
    tech("Vercel", "vercel"),
  ],
  next: {
    slug: "meddocs-wjc",
    title: "Meddocs WJC",
    image: { src: "/meddocs-wjc-slug.webp", alt: "", width: 3600, height: 1530 },
  },
};

export default function EightEHRadioPage() {
  return <ProjectPage project={project} />;
}
