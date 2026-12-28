import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

// The pictures shown when a link to the site is shared: one for the home page and
// one per project. They are the covers of version 4, reset for a small preview:
// the name, one line, and a photo printed as halftone dots that cuts into the name.
// Run `node scripts/share-cards.mjs` after changing a card. It needs Google Chrome;
// set CHROME to its path if it is not in the usual place on a Mac.
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const WIDTH = 1200;
const HEIGHT = 630;
const BLUE = [18, 48, 255];

/*
  print: the photo, the part of it to keep ([x, y] from 0 to 1, and how far to move in),
  where it sits on the card in pixels, the gap between dots, the brightness where dots
  start and reach full size, and how far in from the edges they fade out.
*/
const cards = [
  {
    out: "app/opengraph-image.png",
    home: true,
    lines: ["ARQILA"],
    what: "AI and software engineer.<br>I build things people<br>actually use.",
    print: { src: "me/ye.webp", at: [0.44, 0.17], zoom: 1.5, box: [670, -92, 570, 740], dot: 5, tone: [0.26, 0.6], dark: [0.34, -0.3], fade: [0.34, 0.1] },
  },
  {
    slug: "ganesa-space",
    lines: ["GANESA", "SPACE"],
    what: "Anonymous posts, chat matchmaking and a token wallet for ITB students.",
    print: { src: "ganesa-space-dashboard.png", at: [0.53, 0.5], zoom: 1.22, box: [730, 10, 470, 603], dot: 7, tone: [0.42, 0.82], fade: [0.3, 0.16] },
  },
  {
    slug: "taleka",
    lines: ["TALEKA"],
    what: "A mobile app that keeps the Semai language alive.",
    print: { src: "taleka-card1.png", at: [0.52, 0.45], zoom: 1.1, box: [740, -12, 500, 625], dot: 6, tone: [0.92, 0.98], fade: [0.2, 0.1] },
  },
  {
    slug: "8ehradioitb",
    lines: ["8EH", "RADIO ITB"],
    what: "Live audio, podcasts and articles for ITB's campus radio.",
    print: { src: "8eh-card1.webp", at: [0.52, 0.52], zoom: 1.26, box: [760, 10, 480, 600], dot: 7, tone: [0.72, 0.9], fade: [0.24, 0.14] },
  },
  {
    slug: "gep2025",
    lines: ["GEP", "2025"],
    what: "The website for LFM ITB's yearly student art exhibition.",
    print: { src: "ludic_pic1.webp", at: [0.5, 0.54], zoom: 1.3, box: [640, -20, 540, 675], dot: 7, tone: [0.5, 0.86], fade: [0.26, 0.14] },
  },
  {
    slug: "meddocs-wjc",
    lines: ["MEDDOCS", "WJC"],
    what: "Events, memberships and payments for a motorcycle community.",
    print: { src: "pages/meddocs.webp", at: [0.848, 0.04], zoom: 3.3, box: [780, 0, 460, 630], dot: 7, tone: [0.07, 0.3], fade: [0.2, 0.12] },
  },
  {
    slug: "spakbor-hills",
    lines: ["SPAKBOR", "HILLS"],
    what: "A farming game inspired by Stardew Valley, written in Java.",
    print: { src: "spakbor-1.webp", at: [0.498, 0.442], zoom: 4.1, box: [840, 200, 350, 380], dot: 3.2, tone: [0.62, 0.8], fade: [0.04, 0.04] },
  },
];

const clamp = (value) => Math.min(1, Math.max(0, value));
const smooth = (value) => value * value * (3 - 2 * value);

/** The dots of one photo, drawn at twice the size: the same sums as the shader in components/brutal/focus/Halftone.tsx. */
async function halftone({ src, at, zoom, box, dot, tone, dark, fade }) {
  const width = box[2] * 2;
  const height = box[3] * 2;
  const gap = dot * 2;
  const file = path.join("public", src);
  const photo = await sharp(file).metadata();
  const shape = width / height / (photo.width / photo.height);
  const wide = Math.min(1, shape) / zoom;
  const tall = Math.min(1, 1 / shape) / zoom;
  const crop = {
    left: Math.round((1 - wide) * at[0] * photo.width),
    top: Math.round((1 - tall) * at[1] * photo.height),
    width: Math.floor(wide * photo.width),
    height: Math.floor(tall * photo.height),
  };
  // Shrunk so one pixel is about half a dot: each dot then reads a patch of the photo, not its grain.
  const cols = Math.round((width / gap) * 1.6);
  const rows = Math.round((height / gap) * 1.6);
  const light = await sharp(file).flatten({ background: "#000" }).extract(crop).resize(cols, rows, { fit: "fill" }).removeAlpha().toColourspace("srgb").raw().toBuffer();
  const brightness = (x, y) => {
    const i = (Math.min(rows - 1, Math.max(0, Math.floor((y / height) * rows))) * cols + Math.min(cols - 1, Math.max(0, Math.floor((x / width) * cols)))) * 3;
    return (light[i] * 0.2126 + light[i + 1] * 0.7152 + light[i + 2] * 0.0722) / 255;
  };
  const edge = (x, y) => smooth(clamp(Math.min(x, width - x) / (width * fade[0] + 1))) * smooth(clamp(Math.min(y, height - y) / (height * fade[1] + 1)));
  const plate = (x, y, angle, [from, to]) => {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const gx = (c * x - s * y) / gap;
    const gy = (s * x + c * y) / gap;
    const cx = Math.floor(gx) + 0.5;
    const cy = Math.floor(gy) + 0.5;
    const mx = (c * cx + s * cy) * gap;
    const my = (-s * cx + c * cy) * gap;
    const amount = smooth(clamp((brightness(mx, my) - from) / (to - from))) * edge(mx, my);
    const inside = 0.5 + 0.25 * (Math.cos(2 * Math.PI * (gx - cx)) + Math.cos(2 * Math.PI * (gy - cy)));
    const level = 1.02 - Math.min(amount, 0.96) * 1.02;
    return clamp((inside - level) * gap * 0.5 + 0.5) * smooth(clamp(amount / 0.09));
  };
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const white = plate(x, y, Math.PI / 4, tone);
      const blue = dark ? plate(x, y, Math.PI / 12, dark) * (1 - white) : 0;
      const alpha = white + blue;
      if (alpha <= 0) continue;
      const i = (y * width + x) * 4;
      for (let k = 0; k < 3; k++) pixels[i + k] = (255 * white + BLUE[k] * blue) / alpha;
      pixels[i + 3] = 255 * Math.min(1, alpha);
    }
  }
  const png = await sharp(pixels, { raw: { width, height, channels: 4 } }).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

const inline = async (file, type) => `data:${type};base64,${(await readFile(file)).toString("base64")}`;

async function markup(card) {
  const [left, top, width, height] = card.print.box;
  const dots = `<img class="dots" src="${await halftone(card.print)}" style="left:${left}px;top:${top}px;width:${width}px;height:${height}px">`;
  const logo = card.slug ? `<i class="logo" style="--logo:url(${await inline(`public/v4/logos/${card.slug}.png`, "image/png")})"></i>` : "";
  return `<section class="${card.home ? "home" : "work"}">
    <div class="name">${card.lines.map((line) => `<span>${line}</span>`).join("")}</div>
    ${dots}<b class="tint"></b>
    <div class="what">${logo}<p>${card.what}</p></div>
  </section>`;
}

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Hanken; src: url(${await inline("app/fonts/hanken-grotesk-black.woff2", "font/woff2")}); font-weight: 900; }
@font-face { font-family: Geist; src: url(${await inline("app/fonts/geist.woff2", "font/woff2")}); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
section { position: relative; isolation: isolate; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; color: #fff; font: 600 44px/1.04 Geist; letter-spacing: -0.035em; }
.name { position: absolute; left: 32px; bottom: 32px; font: 900 100px/0.78 Hanken; letter-spacing: -0.03em; white-space: nowrap; transform-origin: 0 100%; }
.name span { display: block; width: max-content; }
.dots { position: absolute; }
.what { position: absolute; z-index: 4; left: 36px; top: 34px; max-width: 580px; text-wrap: balance; }
.logo { display: block; width: 300px; height: 84px; margin-bottom: 20px; background: #fff; -webkit-mask: var(--logo) left center / contain no-repeat; }
.home { background: rgb(${BLUE}); }
.home .tint { display: none; }
/* White dots flip where they cross the name, then one sheet of blue prints over the lot. */
.work { background: #000; }
.work .dots { mix-blend-mode: difference; }
.work .tint { position: absolute; z-index: 3; inset: 0; background: rgb(${BLUE}); mix-blend-mode: screen; }
</style>${(await Promise.all(cards.map(markup))).join("")}
<script>
document.fonts.ready.then(() => {
  for (const name of document.querySelectorAll(".name")) {
    const home = name.closest(".home");
    const lines = [...name.children];
    const widest = Math.max(...lines.map((line) => line.getBoundingClientRect().width));
    // As wide as the card, unless the lines would then climb into the words above them.
    const size = Math.min((${WIDTH} - 64) / widest, home ? 99 : 300 / (lines.length * 78)) * 100;
    name.style.fontSize = size + "px";
    if (home) name.style.transform = "scaleY(1.18)";
  }
});
</script>`;

const work = await mkdtemp(path.join(tmpdir(), "share-cards-"));
try {
  const page = path.join(work, "cards.html");
  const sheet = path.join(work, "cards.png");
  await writeFile(page, html);
  await promisify(execFile)(CHROME, ["--headless", "--hide-scrollbars", "--force-device-scale-factor=2", "--virtual-time-budget=4000", `--user-data-dir=${path.join(work, "profile")}`, `--window-size=${WIDTH},${HEIGHT * cards.length}`, `--screenshot=${sheet}`, pathToFileURL(page).href]);
  await mkdir("public/share", { recursive: true });
  for (const [index, card] of cards.entries()) {
    const file = card.out ?? `public/share/${card.slug}.png`;
    const { size } = await sharp(sheet)
      .extract({ left: 0, top: index * HEIGHT * 2, width: WIDTH * 2, height: HEIGHT * 2 })
      .resize(WIDTH, HEIGHT)
      .png({ palette: true, colours: 32, dither: 0, compressionLevel: 9 })
      .toFile(file);
    console.log(`${file}  ${(size / 1024).toFixed(0)} KB`);
  }
} finally {
  await rm(work, { recursive: true, force: true });
}
