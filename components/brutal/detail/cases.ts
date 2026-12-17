// The six case studies, keyed by slug. The facts come from the project pages
// under app/works and from the resume; nothing here is new, only reworded.
// Image paths stay as full strings: the image optimiser finds files by scanning for them.

import { ganesaSpaceMockups } from "@/lib/ganesa-space-mockups";
import { works, type Photo } from "../content";
import type { Line } from "../focus/Stack";

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** For a picture with a baked-in black surround: the outline of the part worth keeping. */
  clip?: string;
};

/** Where the cover's halftone print sits in the cover, and how coarse its dots are. */
export type PrintBox = { right: string; bottom: string; height: string; ratio: string; dot: number };

export type Print = {
  photo: Photo;
  /** The part of the photo to keep, as "x% y%", and how far to move in on it. */
  at: string;
  zoom: number;
  /**
   * Where the white plate starts and stops printing, 0 (black) to 1 (white).
   * The last two numbers switch the blue plate off: the page inverts the dots
   * where they cross the name instead, so the letters always keep their shape.
   */
  tone?: [number, number, number, number];
  fade?: [number, number];
  wide: PrintBox;
  tall: PrintBox;
};

/** One line of the poster name, with its width in ems, measured from the typeface. */
export type { Line };

export type Case = {
  slug: string;
  /** The full name. The cover prints the short one. */
  name: string;
  lines: { wide: Line[]; tall: Line[] };
  role: string;
  when: string;
  facts: { label: string; value: string }[];
  /** The one result worth leading with, when there is one. */
  result?: string;
  /** Real numbers only. */
  stats?: { value: string; label: string }[];
  links: { label: string; href: string }[];
  summary: string;
  print: Print;
  /** The wide picture that opens the story, shown clean. */
  cover: Shot;
  problem: { title: string; lead: string; body: string[] };
  product: {
    title: string;
    note?: string;
    steps?: { name: string; text: string }[];
    main: Shot[];
    /** Wide pictures that run the full width under the columns. */
    plates?: Shot[];
    /** Two smaller pictures that close the section, side by side. */
    cards?: Shot[];
  };
  built: string[];
  stack: string[];
};

export const cases: Record<string, Case> = {
  "ganesa-space": {
    slug: "ganesa-space",
    name: "Ganesa Space",
    lines: {
      wide: [
        { text: "GANESA", em: 3.83 },
        { text: "SPACE", em: 2.89 },
      ],
      tall: [
        { text: "GANESA", em: 3.83 },
        { text: "SPACE", em: 2.89 },
      ],
    },
    role: "Founder and software engineer",
    when: "Sep 2024 to now",
    facts: [{ label: "Made for", value: "ITB students" }],
    result: "2,800+ active users",
    stats: [
      { value: "2,800+", label: "active users" },
      { value: "269K+", label: "events in 3 months" },
      { value: "2M+", label: "weekly X impressions" },
    ],
    links: [{ label: "Live platform", href: "https://ganesaspace.com" }],
    summary:
      "Ganesa Space is a community platform for ITB students. They post anonymously to X and Instagram, get matched into anonymous realtime chats, and pay for extra features from a token wallet. I founded it and build all of it.",
    print: {
      photo: {
        src: "/ganesa-space-dashboard.png",
        width: 1527,
        height: 1030,
        alt: "The Ganesa Space dashboard on a phone, with menfess, AnonChat and the token wallet",
      },
      at: "53% 50%",
      zoom: 1.22,
      tone: [0.42, 0.82, -1, -2],
      fade: [0.3, 0.16],
      wide: { right: "5vw", bottom: "calc(var(--pad) + 3.4em)", height: "84%", ratio: "0.78", dot: 6 },
      tall: { right: "-9vw", bottom: "calc(var(--pad) + 9.5em)", height: "47svh", ratio: "0.78", dot: 3.6 },
    },
    cover: {
      src: "/ganesa-space-cover.png",
      width: 1942,
      height: 809,
      alt: "Two phones showing the Ganesa Space dashboard and the screen for sending an anonymous post",
      caption: "The dashboard, and the screen for sending a menfess.",
    },
    problem: {
      title: "The idea",
      lead: "One place for the community products ITB students use.",
      body: [
        "Students publish anonymous posts (menfess) to X and Instagram. AnonChat pairs them with another student for an anonymous conversation in real time.",
        "Users stay anonymous to each other. The platform can still trace a post when moderation needs it.",
      ],
    },
    product: {
      title: "What is inside",
      steps: [
        { name: "Anonymous posts", text: "Published to X and Instagram." },
        { name: "AnonChat", text: "Anonymous matchmaking and realtime chat." },
        { name: "Token wallet", text: "Paid features, top-ups and redeemable codes." },
        { name: "Missions and streaks", text: "Rewards for coming back." },
        { name: "DelVote", text: "The community votes to remove a post, next to identity checks and admin moderation." },
      ],
      main: [
        {
          src: "/ganesa-space-dashboard.png",
          width: 1527,
          height: 1030,
          alt: "The Ganesa Space dashboard on a phone, with menfess, AnonChat and the token wallet",
          caption: "Menfess, AnonChat and the wallet, from one dashboard.",
          clip: ganesaSpaceMockups.mobile,
        },
        {
          src: "/ganesa-space-partnership.png",
          width: 1448,
          height: 1086,
          alt: "The Ganesa Space partnership website on desktop",
          caption: "The partnership site.",
          clip: ganesaSpaceMockups.desktop,
        },
      ],
    },
    built: [
      "Built the PostgreSQL setup behind it, with Row-Level Security, indexing and Supabase migrations. It held up through 60,000+ page views.",
      "Automated up to 100 menfess deliveries a day with cron, webhooks, IFTTT pipelines and job queues that retry. That removed about 14 hours of manual posting a week, with 99% delivered on time.",
      "Integrated the Xendit gateway for 170+ transactions a month, using idempotent webhooks, state machines and signature verification. 99.5% reconciliation, zero duplicate charges.",
      "Cut deploys to under 5 minutes by running the VPS with Coolify, Docker and GitHub Actions.",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Go",
      "PostgreSQL",
      "River",
      "Centrifugo",
      "Node.js",
      "Baileys",
      "OpenAPI",
      "Cloudflare R2",
      "Docker",
      "Nginx",
      "PostHog",
      "Resend",
      "Mayar",
    ],
  },

  taleka: {
    slug: "taleka",
    name: "Taleka",
    lines: {
      wide: [{ text: "TALEKA", em: 3.49 }],
      tall: [{ text: "TALEKA", em: 3.49 }],
    },
    role: "Full-stack developer",
    when: "Feb to May 2026",
    facts: [
      { label: "Built at", value: "BorNEO HackWknd 2026" },
      { label: "Kind", value: "Mobile app" },
    ],
    result: "Champion, BorNEO HackWknd 2026",
    stats: [
      { value: "1st", label: "Champion, BorNEO HackWknd 2026" },
      { value: "103", label: "teams" },
      { value: "7", label: "ASEAN countries" },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/pablonification/taleka" }],
    summary:
      "Taleka is a mobile app for keeping the Semai language in use. Elders record stories in their own voice, verified recordings become illustrated stories, and learners practise with an AI coach grounded in vocabulary the community has checked.",
    print: {
      photo: {
        src: "/taleka-cover.png",
        width: 3840,
        height: 1632,
        alt: "Four phones showing Taleka: the AI companion, the welcome screen, Elder Studio and the story dashboard",
      },
      at: "50% 50%",
      zoom: 1,
      tone: [0.92, 0.98, -1, -2],
      fade: [0.08, 0.1],
      wide: { right: "-3vw", bottom: "9svh", height: "31vw", ratio: "2.35", dot: 5 },
      tall: { right: "-34vw", bottom: "calc(var(--pad) + 11em)", height: "46svh", ratio: "1.5", dot: 3.4 },
    },
    cover: {
      src: "/taleka-cover.png",
      width: 3840,
      height: 1632,
      alt: "Four Taleka screens: the AI companion, the welcome screen, Elder Studio and the story dashboard",
      caption: "The AI companion, the welcome screen, Elder Studio and the story dashboard.",
    },
    problem: {
      title: "The problem",
      lead: "Semai has few digital learning resources, and mainstream language tools barely support it.",
      body: [
        "Preserving it takes two things: a way for community elders to share their voices, and practice built on language the community can verify.",
        "Taleka connects both sides in one mobile app.",
      ],
    },
    product: {
      title: "How it works",
      note: "One story, from an elder's voice to a learner's lesson.",
      steps: [
        { name: "An elder records", text: "A story, told out loud in Elder Studio." },
        { name: "Voice becomes text", text: "Elder Studio transcribes the spoken Semai." },
        { name: "The elder checks it", text: "Reviewed against a curated lexicon." },
        { name: "It becomes a story", text: "Verified recordings turn into illustrated stories." },
        { name: "Learners practise", text: "Vocabulary, learning games and a grounded AI coach." },
      ],
      main: [
        {
          src: "/taleka-card1.png",
          width: 1254,
          height: 1254,
          alt: "A hand holding a phone that shows the Taleka welcome screen",
          caption: "The welcome screen.",
        },
        {
          src: "/taleka-card2.png",
          width: 1254,
          height: 1254,
          alt: "The Taleka home screen with the last story read, this week's top tales and a weekly ranking",
          caption: "Community stories and the reading dashboard.",
        },
      ],
    },
    built: [
      "Built the mobile-first app with Ionic, React and Capacitor.",
      "Connected Elder Studio voice recordings to OmniASR transcription and lexicon-based review.",
      "Grounded translation and AI coaching in verified Semai vocabulary and sentence examples.",
      "Turned verified recordings into illustrated stories, with vocabulary practice and learning games around them.",
      "Integrated Supabase for authentication, recording storage and learner progress.",
    ],
    stack: [
      "Ionic",
      "React",
      "Capacitor",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Supabase",
      "PostgreSQL",
      "Node.js",
      "Deno",
      "OmniASR",
      "Hugging Face",
      "Claude Agent SDK",
      "Gemini",
      "Cerebras",
      "OpenRouter",
      "GPT Image 2",
      "Vitest",
    ],
  },

  "8ehradioitb": {
    slug: "8ehradioitb",
    name: "8EH Radio ITB",
    lines: {
      wide: [
        { text: "8EH", em: 1.77 },
        { text: "RADIO ITB", em: 4.5 },
      ],
      tall: [
        { text: "8EH", em: 1.77 },
        { text: "RADIO ITB", em: 4.5 },
      ],
    },
    role: "Project manager and full-stack developer",
    when: "Apr 2025 to Apr 2026",
    facts: [
      { label: "Built for", value: "A campus student radio station" },
      { label: "Kind", value: "Website and admin dashboard" },
    ],
    links: [
      { label: "Live site", href: "https://8ehradioitb.com/" },
      { label: "Code on GitHub", href: "https://github.com/pablonification/8ehradioitb/" },
    ],
    summary:
      "8EH is ITB's student radio station. Its WordPress site was slow and broken, so I led a rebuild in Next.js. The live stream plays on the site, podcasts, blog posts and music charts sit beside it, and the station's team runs all of it from a custom dashboard.",
    print: {
      photo: {
        src: "/8eh-card1.webp",
        width: 966,
        height: 810,
        alt: "A hand holding a phone that shows the 8EH Radio ITB home page",
      },
      at: "52% 52%",
      zoom: 1.26,
      tone: [0.6, 0.88, -1, -2],
      fade: [0.24, 0.14],
      wide: { right: "4vw", bottom: "calc(var(--pad) + 3.4em)", height: "84%", ratio: "0.8", dot: 6 },
      tall: { right: "-2vw", bottom: "calc(var(--pad) + 11em)", height: "56svh", ratio: "0.8", dot: 3.6 },
    },
    cover: {
      src: "/8eh-slug.webp",
      width: 3104,
      height: 1319,
      alt: "The 8EH Radio ITB home page in a desktop browser and on a phone",
      caption: "The home page, on desktop and on a phone.",
    },
    problem: {
      title: "The problem",
      lead: "The old WordPress site was slow and out of date, and listeners were tuning out.",
      body: [
        "8EH makes live broadcasts, podcasts, blog posts and music charts. The site that held them had long loading times, broken links, missing assets, a confusing layout and a stream that would not play on some devices.",
        "We redesigned and rebuilt it from scratch, with three goals: get 8EH back in shape online, make the site easy to use, and give media partners and client agencies a better look at the station.",
      ],
    },
    product: {
      title: "How it works",
      note: "Two sides: what listeners get, and what the station's team runs.",
      steps: [
        { name: "Listeners tune in", text: "The live radio plays right on the site." },
        { name: "More to hear and read", text: "Podcasts, a blog and music charts." },
        { name: "The team logs in", text: "A custom admin dashboard that works across devices." },
        { name: "They publish", text: "Podcasts, blog posts, announcer profiles and partner content." },
        { name: "No developer needed", text: "The operations team runs it all on their own." },
      ],
      main: [
        {
          src: "/pages/8eh.webp",
          width: 1400,
          height: 3808,
          alt: "The 8EH Radio ITB home page from top to bottom: the player, podcasts, campus news, the music chart and the announcers",
          caption: "The home page, top to bottom.",
        },
      ],
      plates: [
        {
          src: "/8eh-slug2.webp",
          width: 3104,
          height: 1319,
          alt: "The 8EH podcast and home pages next to the studio dashboard",
          caption: "The site, and the studio dashboard behind it.",
        },
        {
          src: "/8eh-slug3.webp",
          width: 3104,
          height: 1319,
          alt: "Five 8EH Radio ITB pages on phones",
          caption: "The same pages on a phone.",
        },
      ],
      cards: [
        {
          src: "/8eh-card1.webp",
          width: 966,
          height: 810,
          alt: "A hand holding a phone that shows the 8EH Radio ITB home page",
          caption: "The home page on a phone.",
        },
        {
          src: "/8eh-card2.webp",
          width: 1399,
          height: 832,
          alt: "The 8EH Radio ITB home page in a desktop browser, with the Listen and Join buttons",
          caption: "The top of the home page, with Listen and Join.",
        },
      ],
    },
    built: [
      "Led the full redesign and the move from WordPress to Next.js.",
      "Redesigned the information architecture and the site layout.",
      "Rebuilt the whole platform with React and Next.js.",
      "Added CMS-like editing with Markdown and Remark GFM, so content is easier to write.",
      "Integrated podcast audio streams, blog publishing, music chart updates and announcer profiles.",
      "Set up asset storage that scales, on Cloudinary and Cloudflare R2.",
      "Deployed the site and tuned it for fast loads and phone screens.",
    ],
    stack: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "MongoDB",
      "Node.js",
      "Cloudinary",
      "Cloudflare R2",
      "Remark.js",
      "JavaScript",
      "Vercel",
    ],
  },

  gep2025: {
    slug: "gep2025",
    name: "Ganesha Exhibition Programme 2025",
    lines: {
      wide: [
        { text: "GEP", em: 1.81 },
        { text: "2025", em: 2.14 },
      ],
      tall: [
        { text: "GEP", em: 1.81 },
        { text: "2025", em: 2.14 },
      ],
    },
    role: "Frontend engineer",
    when: "2025",
    facts: [
      { label: "Made for", value: "Liga Film Mahasiswa ITB" },
      { label: "Kind", value: "Event website" },
    ],
    links: [
      { label: "Live site", href: "https://gep-ludic-2025.vercel.app/" },
      { label: "Code on GitHub", href: "https://github.com/wisauce/GEP-Ludic-2025" },
    ],
    summary:
      "Ganesha Exhibition Programme is the yearly student art exhibition of Liga Film Mahasiswa ITB. The 2025 edition was Ludic. I built the frontend of its website from the design team's mockups: loud, playful pages that still get the key information across.",
    print: {
      photo: {
        src: "/ludic_pic1.webp",
        width: 927,
        height: 802,
        alt: "The Ludic home page on a phone, with a countdown, the event dates and a free entry button",
      },
      at: "50% 54%",
      zoom: 1.3,
      tone: [0.42, 0.86, -1, -2],
      fade: [0.26, 0.14],
      wide: { right: "5vw", bottom: "calc(var(--pad) + 3.4em)", height: "84%", ratio: "0.8", dot: 6 },
      tall: { right: "-2vw", bottom: "calc(var(--pad) + 11em)", height: "56svh", ratio: "0.8", dot: 3.6 },
    },
    cover: {
      src: "/gep-cover.webp",
      width: 9312,
      height: 3957,
      alt: "The Ludic home page in a desktop browser and on a phone",
      caption: "The Ludic home page, on desktop and on a phone.",
    },
    problem: {
      title: "The problem",
      lead: "The site had to feel as playful and experimental as the exhibition, and still get the key information across.",
      body: [
        "GEP shows student artworks that explore and push boundaries, and the event itself is vibrant. A site that only informed would not be enough: it had to pull visitors into the feel of the exhibition.",
        "We went for bold, eye-catching UI that matches the event's visual energy and holds attention online.",
      ],
    },
    product: {
      title: "The site",
      note: "One long page. From the top:",
      steps: [
        { name: "The title", text: "Step into the world of Ludic." },
        { name: "Countdown", text: "Time left until the opening, the event dates and a free entry button." },
        { name: "About Ludic", text: "What the exhibition is about." },
        { name: "Artworks", text: "Student works from the show." },
        { name: "About us", text: "Liga Film Mahasiswa ITB, the organiser." },
        { name: "Sponsors", text: "Room for the event's sponsors." },
      ],
      cards: [
        {
          src: "/ludic_pic1.webp",
          width: 927,
          height: 802,
          alt: "The Ludic home page on a phone, with a countdown, the event dates and a free entry button",
          caption: "The countdown, the dates and free entry, on a phone.",
        },
        {
          src: "/ludic_pic4.webp",
          width: 1427,
          height: 876,
          alt: "The Ludic home page on desktop, with the menu and the big Ludic logo",
          caption: "The home page, up close.",
        },
      ],
      main: [
        {
          src: "/pages/gep.webp",
          width: 1400,
          height: 3933,
          alt: "The GEP 2025 site from top to bottom: the Ludic title, a countdown, about, artworks, the organiser and sponsors",
          caption: "The whole site, top to bottom.",
        },
      ],
      plates: [
        {
          src: "/gep-slug.webp",
          width: 9312,
          height: 3957,
          alt: "The about and artworks sections of the GEP 2025 site",
          caption: "About the show, and the artworks.",
        },
      ],
    },
    built: [
      "Built responsive layouts from the design mockups.",
      "Made the dynamic components with React and Next.js.",
      "Styled with Tailwind CSS to keep the design consistent.",
      "Tuned performance for phone and desktop.",
      "Worked closely with the design and content teams to keep the visuals aligned.",
    ],
    stack: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Vercel"],
  },

  "meddocs-wjc": {
    slug: "meddocs-wjc",
    name: "Meddocs West Java Chapter",
    lines: {
      wide: [
        { text: "MEDDOCS", em: 4.63 },
        { text: "WJC", em: 2.17 },
      ],
      tall: [
        { text: "MEDDOCS", em: 4.63 },
        { text: "WJC", em: 2.17 },
      ],
    },
    role: "Full-stack developer and project manager",
    when: "2025",
    facts: [
      { label: "Built for", value: "Meddocs West Java Chapter" },
      { label: "Kind", value: "Web platform" },
    ],
    links: [
      { label: "Live site", href: "https://meddocswjc.com/" },
      { label: "Code on GitHub", href: "https://github.com/pablonification/project-wjc/" },
    ],
    summary:
      "Meddocs West Java Chapter is a motorcycle community that ran its events, member data, payments and announcements by hand. I led the project and built one platform for all of it: sign-in verified over WhatsApp, event registration, online payment, news and event documentation.",
    print: {
      photo: {
        src: "/pages/meddocs.webp",
        width: 1400,
        height: 2236,
        alt: "A rider on a forest road, the photo that opens the Meddocs WJC home page",
      },
      at: "80% 4%",
      zoom: 2.3,
      tone: [0.07, 0.3, -1, -2],
      fade: [0.2, 0.16],
      wide: { right: "0", bottom: "calc(var(--pad) + 3.4em)", height: "84%", ratio: "1.1", dot: 6 },
      tall: { right: "-22vw", bottom: "calc(var(--pad) + 9em)", height: "44svh", ratio: "1", dot: 3.6 },
    },
    cover: {
      src: "/meddocs-wjc-slug.webp",
      width: 3600,
      height: 1530,
      alt: "The Meddocs WJC login screen and news page on two phones",
      caption: "The login screen and the news page.",
    },
    problem: {
      title: "The problem",
      lead: "The community ran its events, member data, payments and announcements all by hand.",
      body: [
        "That made things slow, caused miscommunication and left no single place to find important data.",
        "The project set out to build a custom platform that automates it end to end, from event registration and payment to shared information and member documentation.",
      ],
    },
    product: {
      title: "How it works",
      note: "The path a member takes.",
      steps: [
        { name: "Get verified", text: "Members sign in and get verified through WhatsApp." },
        { name: "Join an event", text: "Registration happens on the platform." },
        { name: "Pay online", text: "Checkout runs through a payment gateway." },
        { name: "Stay informed", text: "Community information sits in one central place." },
        { name: "Look back", text: "Event documentation is kept in the cloud." },
      ],
      main: [
        {
          src: "/pages/meddocs.webp",
          width: 1400,
          height: 2236,
          alt: "The Meddocs WJC home page from top to bottom: a rider on a forest road, upcoming events, the club and the latest news",
          caption: "The home page, top to bottom.",
        },
      ],
      plates: [
        {
          src: "/meddocs-wjc-slug2.webp",
          width: 3600,
          height: 1530,
          alt: "The Meddocs WJC login and news screens on phones, and the home page on a laptop",
          caption: "Login, news and the home page.",
        },
        {
          src: "/meddocs-wjc-slug3.webp",
          width: 3600,
          height: 1530,
          alt: "The Meddocs WJC merchandise, events and documentation screens on phones",
          caption: "Merchandise, events and the photo archive.",
        },
      ],
      cards: [
        {
          src: "/wjc-card1.webp",
          width: 1021,
          height: 828,
          alt: "The Meddocs WJC login screen on a phone, asking for a phone number and password",
          caption: "Log in with a phone number.",
        },
        {
          src: "/wjc-card2.webp",
          width: 1367,
          height: 846,
          alt: "The Meddocs WJC home page, with a rider on a forest road and a menu for events, news, documentation and merchandise",
          caption: "The home page.",
        },
      ],
    },
    built: [
      "Defined the system architecture and the user workflows.",
      "Designed and built the full-stack platform with React and Next.js.",
      "Integrated Midtrans as the payment gateway.",
      "Built a cloud media system for event documentation with Cloudinary.",
      "Managed the database and backend structure with MongoDB and Prisma.",
      "Added sign-in and verification through WhatsApp with Twilio.",
      "Led sprint planning, team coordination and stakeholder communication.",
    ],
    stack: ["React", "Next.js", "Tailwind CSS", "MongoDB", "Node.js", "Prisma", "Cloudinary", "Midtrans", "Twilio"],
  },

  "spakbor-hills": {
    slug: "spakbor-hills",
    name: "Spakbor Hills",
    lines: {
      wide: [
        { text: "SPAKBOR", em: 4.24 },
        { text: "HILLS", em: 2.45 },
      ],
      tall: [
        { text: "SPAKBOR", em: 4.24 },
        { text: "HILLS", em: 2.45 },
      ],
    },
    role: "Game developer",
    when: "2025",
    facts: [{ label: "Kind", value: "2D game" }],
    links: [
      { label: "Try the game", href: "https://github.com/pablonification/repository-tugas-besar-oop-2025/releases" },
      { label: "Code on GitHub", href: "https://github.com/pablonification/repository-tugas-besar-oop-2025" },
    ],
    summary:
      "Spakbor Hills is a 2D farming and life simulation inspired by Stardew Valley. It runs on an engine written from scratch in Java, with no game framework: farming, a clock, seasons, villagers and a pixel-style UI in Swing.",
    print: {
      photo: {
        src: "/spakbor-1.webp",
        width: 4983,
        height: 2784,
        alt: "The Spakbor Hills title screen: a pixel sky, green hills and the start menu",
      },
      at: "50% 50%",
      zoom: 1,
      tone: [0.56, 0.8, -1, -2],
      fade: [0.2, 0.12],
      wide: { right: "0", bottom: "calc(var(--pad) + 3.4em)", height: "84%", ratio: "1.12", dot: 6 },
      tall: { right: "-10vw", bottom: "33svh", height: "40svh", ratio: "1.02", dot: 3.6 },
    },
    cover: {
      src: "/spakbor-slug.webp",
      width: 4506,
      height: 2526,
      alt: "Spakbor Hills gameplay: the player stands next to a stack of chests, with a pond above and a status bar showing time, date, weather and energy",
      caption: "In the game. The bar on top shows time, date, weather and energy.",
    },
    problem: {
      title: "The challenge",
      lead: "The charm and depth of a simulation game, in an engine built from scratch.",
      body: [
        "Spakbor Hills is a 2D farming and life sim, made with no popular game framework or engine. I wanted it to feel immersive and a little nostalgic.",
        "It started as a way to dig into object-oriented design, event-based gameplay and pixel-style UI, using only native Java tools.",
      ],
    },
    product: {
      title: "How it plays",
      note: "Life on the farm.",
      steps: [
        { name: "Grow crops", text: "Plant them and look after the farm." },
        { name: "Explore", text: "Walk around and see what is out there." },
        { name: "Meet the villagers", text: "Talk to the people who live in the game." },
        { name: "Watch the clock", text: "Time keeps moving, and day turns into night." },
        { name: "Ride the seasons", text: "The seasons change as the days go by." },
      ],
      main: [
        {
          src: "/spakbor-1.webp",
          width: 4983,
          height: 2784,
          alt: "The Spakbor Hills title screen: a pixel sky, green hills and the start menu",
          caption: "The title screen.",
        },
        {
          src: "/spakbor-4.webp",
          width: 4506,
          height: 2526,
          alt: "The inventory open over the farm",
          caption: "The inventory.",
        },
        {
          src: "/spakbor-7.webp",
          width: 4506,
          height: 2526,
          alt: "The player next to the pond",
          caption: "The pond.",
        },
        {
          src: "/spakbor-9.webp",
          width: 4506,
          height: 2526,
          alt: "The shop menu with a list of things to buy",
          caption: "The shop.",
        },
        {
          src: "/spakbor-10.webp",
          width: 4506,
          height: 2526,
          alt: "A conversation with a villager named Emily",
          caption: "Talking to Emily.",
        },
      ],
      cards: [
        {
          src: "/spakbor-card1.webp",
          width: 1056,
          height: 790,
          alt: "The Spakbor Hills title screen, with a menu to start or load a game",
          caption: "Start, load, or manage saves.",
        },
        {
          src: "/spakbor-card2.webp",
          width: 1070,
          height: 753,
          alt: "The player holding a hoe on a grassy field next to a large pond",
          caption: "Day 1, spring, already raining.",
        },
      ],
    },
    built: [
      "Designed the game systems: time cycles, player stats and planting.",
      "Built the day and night cycle and the changing seasons.",
      "Made the UI with Java Swing.",
      "Managed assets and animations for characters and objects.",
      "Structured the code with Gradle and object-oriented principles.",
      "Debugged player interactions, collision and event triggers.",
    ],
    stack: ["Java", "Java Swing", "SLF4J", "GSON", "JUnit"],
  },
};

/** The six, in the order the home page lists them. */
export const order = works.map((work) => work.slug).filter((slug) => slug in cases);

export function around(slug: string) {
  const at = order.indexOf(slug);
  const step = (by: number) => cases[order[(at + by + order.length) % order.length]];
  return { index: at, total: order.length, previous: step(-1), next: step(1) };
}

export const work = (slug: string) => works.find((item) => item.slug === slug)!;
