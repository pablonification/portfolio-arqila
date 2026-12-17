// Everything the three brutalist versions say. The words come from the
// resume and the project pages, so each version only decides how it looks.

export const me = {
  first: "Arqila",
  middle: "Surya",
  last: "Putra",
  name: "Arqila Surya Putra",
  job: "AI and software engineer",
  school: "ITB class of 2027",
  city: "Bandung, Indonesia",
  line: "I build things people actually use.",
  about: "I build software and AI products for real users, from a campus platform with 2,800+ active students to an app that keeps a language alive. I also enter a lot of hackathons.",
  email: "arqilasp@gmail.com",
  resume: "/portfolio.pdf",
};

export const links = [
  { label: "GitHub", href: "https://github.com/pablonification" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arqila-surya-putra/" },
  { label: "Instagram", href: "https://instagram.com/arqilasp" },
  { label: "Letterboxd", href: "https://letterboxd.com/meninblacked/" },
  { label: "Spotify", href: "https://open.spotify.com/user/31yzm7xwxf7ckfwnpo2frvlvinha?si=45af59bfe15c4594" },
];

export type Work = {
  slug: string;
  name: string;
  /** Short name for tight spaces. */
  short: string;
  what: string;
  role: string;
  /** One number or result worth leading with, when there is one. */
  proof?: string;
  image: { src: string; width: number; height: number; position?: string };
};

export const works: Work[] = [
  {
    slug: "ganesa-space",
    name: "Ganesa Space",
    short: "Ganesa Space",
    what: "Anonymous posts, chat matchmaking and a token wallet for ITB students.",
    role: "Founder, software engineer",
    proof: "2,800+ active users",
    image: { src: "/ganesa-space-cover.png", width: 1942, height: 809 },
  },
  {
    slug: "taleka",
    name: "Taleka",
    short: "Taleka",
    what: "A mobile app that keeps the Semai language alive with elder voices and an AI coach.",
    role: "Full-stack",
    proof: "Champion, BorNEO HackWknd 2026",
    image: { src: "/taleka-card1.png", width: 1254, height: 1254, position: "50% 30%" },
  },
  {
    slug: "8ehradioitb",
    name: "8EH Radio ITB",
    short: "8EH Radio ITB",
    what: "Live audio, podcasts and articles for ITB's campus radio.",
    role: "Project manager, full-stack",
    image: { src: "/pages/8eh.webp", width: 1400, height: 3808, position: "50% 0%" },
  },
  {
    slug: "gep2025",
    name: "Ganesha Exhibition Programme 2025",
    short: "GEP 2025",
    what: "The website for LFM ITB's yearly student art exhibition.",
    role: "Frontend",
    image: { src: "/pages/gep.webp", width: 1400, height: 3933, position: "50% 0%" },
  },
  {
    slug: "meddocs-wjc",
    name: "Meddocs West Java Chapter",
    short: "Meddocs WJC",
    what: "Events, memberships, payments and paperwork for a motorcycle community.",
    role: "Full-stack, project manager",
    image: { src: "/pages/meddocs.webp", width: 1400, height: 2236, position: "50% 0%" },
  },
  {
    slug: "spakbor-hills",
    name: "Spakbor Hills",
    short: "Spakbor Hills",
    what: "A farming game inspired by Stardew Valley, written in Java.",
    role: "Game developer",
    image: { src: "/spakbor-1.webp", width: 1920, height: 1080 },
  },
];

// Built for competitions. Each links to its repository.
export const builds = [
  {
    name: "Kirana",
    year: "2026",
    tag: "Dyslexia screening",
    what: "Dyslexia screening with handwriting, voice and eye tracking.",
    result: "3rd place, HackFest UC",
    href: "https://github.com/pablonification/kirana-assistive-learning",
  },
  {
    name: "AquaMine AI",
    year: "2026",
    tag: "Mine water early warning",
    what: "Early warning for acid mine drainage, from sensors and drones.",
    result: "2nd runner up, ISMC XV",
    href: "https://github.com/dasarpemrograman/aquamine",
  },
  {
    name: "SatuPintu",
    year: "2025",
    tag: "City hotline, voice AI",
    what: "One phone number for every city complaint, answered by voice AI.",
    result: "",
    href: "https://github.com/pablonification/satu-pintu",
  },
  {
    name: "Setorin",
    year: "2025",
    tag: "Recycling rewards",
    what: "Recycling rewards with live bottle detection.",
    result: "1st runner up, COMPFEST 17",
    href: "https://github.com/pablonification/Setorin-AICCompfest2025",
  },
];

export const awards = [
  { year: "2026", place: "Champion", event: "BorNEO HackWknd", by: "Universiti Malaysia Sarawak" },
  { year: "2026", place: "2nd runner up", event: "ISMC XV Hackathon", by: "Indonesia Student Mining Competition" },
  { year: "2026", place: "2nd runner up", event: "NUS FoodTech Competition", by: "National University of Singapore" },
  { year: "2026", place: "3rd place", event: "HackFest UC", by: "Universitas Ciputra" },
  { year: "2025", place: "1st runner up", event: "COMPFEST 17 AI Innovation Challenge", by: "Universitas Indonesia" },
  { year: "2025, 2026", place: "Awardee, twice", event: "Ganesha Karya", by: "Institut Teknologi Bandung" },
  { year: "2024", place: "Best innovation", event: "International Leadership in Action Summit", by: "Salman ITB" },
];

export const jobs = [
  { role: "Software engineer intern", at: "Xtremax", from: "Oct 2026", to: "now", now: true },
  { role: "Creator and maintainer", at: "Edunex Plus", from: "Sep 2026", to: "now", now: true },
  { role: "Head of technology development", at: "HMIF ITB", from: "Apr 2026", to: "now", now: true },
  { role: "Founder, software engineer", at: "Ganesa Space", from: "Sep 2024", to: "now", now: true },
  { role: "Software engineer intern", at: "Pakuwon Group", from: "Jun 2026", to: "Aug 2026", now: false },
  { role: "Head of IT department", at: "OSKM ITB 2026", from: "May 2026", to: "Sep 2026", now: false },
  { role: "AI engineer intern", at: "Containder Indonesia", from: "Apr 2025", to: "Aug 2025", now: false },
];

export type Photo = { src: string; xerox?: string; width: number; height: number; alt: string };

/** Where a photo's photocopied print lives. Built here so the image optimiser leaves the file as it is. */
export const xeroxSrc = (name: string) => `/me/xerox/${name}.png`;

export const photos = {
  ye: {
    src: "/me/ye.webp",
    xerox: "ye",
    width: 1048,
    height: 1416,
    alt: "Arqila in a leather jacket, arms crossed, looking away",
  },
  poster: {
    src: "/me/ye-poster.webp",
    width: 1200,
    height: 1600,
    alt: "A poster Arqila made for Ye at Gelora Bung Karno Stadium, 24 October 2026",
  },
  singapore: {
    src: "/me/singapore.webp",
    xerox: "singapore",
    width: 1070,
    height: 1600,
    alt: "Arqila in a blue hoodie on a rooftop, a golden dome behind him",
  },
  park: {
    src: "/me/park.webp",
    xerox: "park",
    width: 912,
    height: 1136,
    alt: "Arqila on a park path at night, headphones in",
  },
  rays: {
    src: "/me/rays.webp",
    xerox: "rays",
    width: 864,
    height: 1152,
    alt: "Arqila leaning on a rail, beams of light crossing behind him",
  },
  crowd: {
    src: "/me/crowd.webp",
    xerox: "crowd",
    width: 1200,
    height: 1600,
    alt: "Arqila from behind in the crowd at the Ye show, the stage under a blue sky",
  },
  sparklers: {
    src: "/me/sparklers.webp",
    xerox: "sparklers",
    width: 900,
    height: 1600,
    alt: "Arqila holding two lit sparklers",
  },
  stadium: {
    src: "/me/stadium.webp",
    width: 1034,
    height: 1018,
    alt: "Arqila at the stadium, printed in hard blue and pink",
  },
} satisfies Record<string, Photo>;

// The tools on the live site's tech stack card, grouped by what they are for.
export const stack = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Go", "Java", "C"] },
  { group: "Web and mobile", items: ["React", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "FastAPI", "Ionic", "Capacitor"] },
  { group: "Data", items: ["PostgreSQL", "Supabase", "MongoDB", "Redis"] },
  { group: "AI", items: ["Gemini", "Whisper", "Vercel AI SDK"] },
  { group: "Shipping", items: ["Docker", "Git", "GitHub", "Coolify", "Dokploy", "Cloudflare R2", "Clerk", "Xendit", "Midtrans"] },
];

// Five stars on Letterboxd.
export const films = [
  { src: "/me/films/12-angry-men.jpg", title: "12 Angry Men" },
  { src: "/me/films/inception.jpg", title: "Inception" },
  { src: "/me/films/the-odyssey.jpg", title: "The Odyssey" },
  { src: "/me/films/sentimental-value.jpg", title: "Sentimental Value" },
  { src: "/me/films/jonis-promise.jpg", title: "Joni's Promise" },
  { src: "/me/eternal-sunshine.jpg", title: "Eternal Sunshine of the Spotless Mind" },
];

export const song = { title: "On Sight", by: "Kanye West", album: "Yeezus", edit: "Akimbo Edit", src: "/on-sight-clean.mp3" };

/** A five-point star, drawn once and reused at every size. */
export const STAR = "M50 2 61.8 37.6h37.4L68.9 59.6l11.6 35.6L50 73.2 19.5 95.2l11.6-35.6L.8 37.6h37.4z";
