import type { Metadata } from "next";
import { shareCard } from "@/lib/share-card";
import StackIcon from "tech-stack-icons";
import ProjectPage, { StackImage, type Project } from "@/components/project/ProjectPage";

export const metadata: Metadata = {
  title: "Meddocs West Java Chapter",
  description:
    "An all-in-one operational platform for motorcycle communities, covering events, membership, payments, and documentation.",
  ...shareCard("meddocs-wjc"),
};

const stackIcon = (name: string, icon: string) => ({
  name,
  icon: <StackIcon name={icon} />,
});

const project: Project = {
  slug: "meddocs-wjc",
  title: "Meddocs WJC",
  titleScale: 0.7,
  subtitle:
    "An all-in-one platform that helps a motorcycle community run its events, memberships, payments, and documentation.",
  scribble: "everything in one place",
  facts: [
    { label: "My role", value: "Full Stack Developer, Project Manager" },
    { label: "Built for", value: "Meddocs West Java Chapter" },
    { label: "Kind", value: "Web platform" },
  ],
  links: [
    {
      label: "GitHub",
      href: "https://github.com/pablonification/project-wjc/",
      kind: "github",
    },
    { label: "Live demo", href: "https://meddocswjc.com/", kind: "live" },
  ],
  cover: {
    src: "/meddocs-wjc-slug.webp",
    alt: "Meddocs WJC login screen and news page on two phones",
    width: 3600,
    height: 1530,
  },
  shots: [
    {
      src: "/wjc-card1.webp",
      alt: "Meddocs WJC login screen on a phone, asking for a phone number and password",
      width: 1021,
      height: 828,
      note: "log in with your phone number",
      cutout: true,
    },
    {
      src: "/wjc-card2.webp",
      alt: "Meddocs WJC home page with a rider on a forest road and a menu for events, news, documentation, and merchandise",
      width: 1367,
      height: 846,
      note: "the home page",
      cutout: true,
    },
  ],
  gallery: [
    {
      src: "/meddocs-wjc-slug2.webp",
      alt: "Meddocs WJC login and news screens on phones, and the home page on a laptop",
      width: 3600,
      height: 1530,
      note: "login, news, and the home page",
    },
    {
      src: "/meddocs-wjc-slug3.webp",
      alt: "Meddocs WJC merchandise, events, and documentation screens on phones",
      width: 3600,
      height: 1530,
      note: "merch, events, and the photo archive",
    },
  ],
  fullPage: {
    src: "/pages/meddocs.webp",
    alt: "The Meddocs WJC home page from top to bottom",
    width: 1400,
    height: 2236,
  },
  problem: {
    highlight:
      "The community ran its events, member data, payments, and announcements all by hand.",
    paragraphs: [
      "That made things slow, caused miscommunication, and left no single place to find important data.",
      "This project set out to build a custom platform that automates it end to end, from event registration and payment to shared information and member documentation.",
    ],
  },
  steps: {
    heading: "How it works",
    aside: "(for a member)",
    items: [
      { title: "Get verified", text: "Members sign in and get verified through WhatsApp." },
      { title: "Join an event", text: "Registration happens on the platform." },
      { title: "Pay online", text: "Checkout runs through a payment gateway." },
      { title: "Stay informed", text: "Community information sits in one central place." },
      { title: "Look back", text: "Event documentation is kept in the cloud." },
    ],
  },
  built: {
    roles: ["Full Stack Developer", "Project Manager"],
    items: [
      "Defining the system architecture and user workflows",
      "Designing and building the full-stack web platform with React and Next.js",
      "Integrating Midtrans as the payment gateway",
      "Building a cloud media system for event documentation with Cloudinary",
      "Managing the database and backend structure with MongoDB and Prisma",
      "Adding sign-in and verification through WhatsApp with Twilio",
      "Leading sprint planning, team coordination, and stakeholder communication",
    ],
  },
  stack: [
    stackIcon("React", "react"),
    { name: "Next.js", icon: <StackImage src="/tech/nextjs.svg" /> },
    stackIcon("Tailwind CSS", "tailwindcss"),
    stackIcon("MongoDB", "mongodb"),
    stackIcon("Node.js", "nodejs"),
    stackIcon("Prisma", "prisma"),
    stackIcon("Cloudinary", "cloudinary"),
    { name: "Midtrans", icon: <StackImage src="/midtrans.webp" /> },
    { name: "Twilio", icon: <StackImage src="/twilio.svg" /> },
  ],
  next: {
    slug: "spakbor-hills",
    title: "Spakbor Hills",
    image: { src: "/spakbor-slug.webp", alt: "", width: 4506, height: 2526 },
  },
};

export default function MeddocsWJCPage() {
  return <ProjectPage project={project} />;
}
