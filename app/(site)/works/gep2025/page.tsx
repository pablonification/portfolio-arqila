import type { Metadata } from "next";
import { shareCard } from "@/lib/share-card";
import StackIcon from "tech-stack-icons";
import ProjectPage, { StackImage, type Project } from "@/components/project/ProjectPage";

export const metadata: Metadata = {
  title: "GEP 2025",
  description:
    "The website for Ganesha Exhibition Programme 2025, a yearly student art exhibition.",
  ...shareCard("gep2025"),
};

const tech = (name: string, icon: string) => ({
  name,
  icon: <StackIcon name={icon} />,
});

const project: Project = {
  slug: "gep2025",
  title: "GEP 2025",
  titleScale: 0.75,
  subtitle:
    "The website for Ganesha Exhibition Programme 2025, a yearly student art exhibition.",
  scribble: "the world of ludic",
  facts: [
    { label: "My role", value: "Frontend Engineer" },
    { label: "Made for", value: "Liga Film Mahasiswa ITB" },
    { label: "Kind", value: "Event website" },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/wisauce/GEP-Ludic-2025", kind: "github" },
    { label: "Live demo", href: "https://gep-ludic-2025.vercel.app/", kind: "live" },
  ],
  cover: {
    src: "/gep-cover.webp",
    alt: "The Ludic home page in a desktop browser and on a phone",
    width: 9312,
    height: 3957,
  },
  shots: [
    {
      src: "/ludic_pic1.webp",
      alt: "Ludic home page on a phone, with a countdown, the event dates, and a free entry button",
      width: 927,
      height: 802,
      note: "counting down on a phone",
      cutout: true,
    },
    {
      src: "/ludic_pic4.webp",
      alt: "Ludic home page on desktop, with the menu and the big Ludic logo",
      width: 1427,
      height: 876,
      note: "the home page, up close",
      cutout: true,
    },
  ],
  gallery: [
    {
      src: "/gep-slug.webp",
      alt: "The about and artworks sections of the GEP 2025 site",
      width: 9312,
      height: 3957,
      note: "about the show, and the artworks",
    },
  ],
  fullPage: {
    src: "/pages/gep.webp",
    alt: "The GEP 2025 site from top to bottom",
    width: 1400,
    height: 3933,
  },
  problem: {
    highlight:
      "The team needed a website that felt as vibrant, playful, and experimental as the exhibition, and still got the key info across.",
    paragraphs: [
      "GEP shows student artworks that explore and push boundaries. So the site could not just inform. It had to pull visitors into the feel of the exhibition.",
      "We went for bold, eye-catching UI/UX that matches the event's visual energy and grabs attention online.",
    ],
  },
  built: {
    roles: ["Frontend Engineer"],
    items: [
      "Building responsive layouts from the design mockups",
      "Making dynamic components with React and Next.js",
      "Styling with Tailwind CSS to keep the design consistent",
      "Tuning performance for mobile and desktop",
      "Working closely with the design and content teams to keep the visuals aligned",
    ],
  },
  stack: [
    tech("React", "react"),
    { name: "Next.js", icon: <StackImage src="/tech/nextjs.svg" /> },
    tech("Tailwind CSS", "tailwindcss"),
    tech("JavaScript", "js"),
    tech("Vercel", "vercel"),
  ],
  next: {
    slug: "8ehradioitb",
    title: "8EH Radio ITB",
    image: { src: "/8eh-slug.webp", alt: "", width: 3104, height: 1319 },
  },
};

export default function GEP2025Page() {
  return <ProjectPage project={project} />;
}
