import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Photocopier prints: each photo becomes pure black and white with grain,
// the way a gig poster is run off a copier. Layered with `multiply`, the
// white drops out and the black sits on whatever colour is behind it.
// Run `node scripts/xerox-images.mjs` after adding a photo to the list.
const prints = [
  // [source in public/, output name, lift (brightens shadows), grain]
  ["me/ye.webp", "ye", 1.0, 0.34],
  ["me/singapore.webp", "singapore", 1.05, 0.34],
  ["me/rays.webp", "rays", 1.25, 0.36],
  ["me/park.webp", "park", 1.7, 0.36],
  ["me/crowd.webp", "crowd", 1.35, 0.34],
  ["me/sparklers.webp", "sparklers", 1.2, 0.36],
];

const WIDTH = 760;
const out = "public/me/xerox";
await mkdir(out, { recursive: true });

// A fixed seed keeps the grain identical between runs, so files only change
// when a photo does.
let seed = 20261024;
const random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

for (const [source, name, lift, grain] of prints) {
  const { data, info } = await sharp(path.join("public", source))
    .resize({ width: WIDTH })
    .greyscale()
    .normalise({ lower: 2, upper: 98 })
    .gamma(1 / 1)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const bits = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i++) {
    const tone = Math.pow(data[i] / 255, 1 / lift);
    // Two random draws averaged: grain that clumps a little, like toner.
    const noise = (random() + random() - 1) * grain;
    bits[i] = tone + noise > 0.5 ? 255 : 0;
  }

  const file = path.join(out, `${name}.png`);
  const result = await sharp(bits, { raw: { width: info.width, height: info.height, channels: 1 } })
    .png({ palette: true, colours: 2, compressionLevel: 9 })
    .toFile(file);
  console.log(`${file}  ${info.width}×${info.height}  ${(result.size / 1024).toFixed(0)} KB`);
}
