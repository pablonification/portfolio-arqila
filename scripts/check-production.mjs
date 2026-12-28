import assert from "node:assert/strict";

const base = process.argv[2] || "http://127.0.0.1:3222";
const routes = ["/", "/works/ganesa-space", "/works/taleka", "/works/8ehradioitb", "/works/gep2025", "/works/spakbor-hills", "/works/meddocs-wjc", "/experiences", "/coming-soon", "/shortener", "/s/nonexistent-performance-check"];
// Visitors get the old or the new design at random (see middleware.ts). These checks are for the old one.
const old = { headers: { cookie: "site-pick=old" } };
let initialBytes = 0;
for (const route of routes) {
  const response = await fetch(base + route, old);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert.match(html, /<nav/, `${route}: persistent navigation`);
  assert.match(html, /<meta name="viewport"[^>]*viewport-fit=cover/, `${route}: extend the background into iPhone safe areas`);
  if (route === "/") {
    const hero = html.match(/<div[^>]*id="hola"[^>]*>/)?.[0];
    assert.ok(hero && !hero.includes("opacity-0"), "Opening text must be visible before hydration");
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map(([image]) => image);
    const previews = images.filter(image => image.includes("background-image:"));
    assert.ok(previews.length >= 15, "Home images must have loading previews");
    assert.ok(previews.every(image => /sizes="[^"]+"/.test(image)), "Responsive images need sizes");
    assert.match(html, /Loading interactive contact card/, "Deferred 3D scene needs a skeleton");
    assert.match(html, /Loading tech stack/, "Deferred physics needs a skeleton");
    assert.match(html, /preload="none"/, "Audio must wait for playback");
    const scripts = new Set([...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map(match => match[1]));
    for (const script of scripts) initialBytes += (await (await fetch(new URL(script, base))).arrayBuffer()).byteLength;
    assert.ok(initialBytes < 1_000_000, `Initial JavaScript too large: ${initialBytes} bytes`);
    const cssFiles = new Set([...html.matchAll(/href="([^"]+\.css)"/g)].map(match => match[1]));
    for (const file of cssFiles) assert.doesNotMatch(await (await fetch(new URL(file, base))).text(), /fonts\.googleapis\.com/, "Fonts must be self-hosted");
  }
  if (route.startsWith("/works/")) {
    assert.match(html, /background-image:/, `${route}: cover loading preview`);
    assert.match(html, /rel="preload"[^>]*as="image"/, `${route}: prioritize the work cover`);
  }
  console.log(`PASS ${route}`);
}
for (const [oldRoute, destination] of [["/works/taskly", "/works/taleka"], ["/works/draftanakitb", "/works/ganesa-space"]]) {
  const response = await fetch(base + oldRoute, { redirect: "manual" });
  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), destination);
}
// The new design answers at the same addresses, and ?v= picks a design whatever was remembered.
for (const route of ["/", "/works/ganesa-space", "/works/taleka", "/works/8ehradioitb", "/works/gep2025", "/works/spakbor-hills", "/works/meddocs-wjc"]) {
  const response = await fetch(`${base}${route}?v=new`, old);
  assert.equal(response.status, 200, `${route}: new design`);
  assert.match(response.headers.get("set-cookie") ?? "", /site-pick=new/, `${route}: remember the new design`);
  const html = await response.text();
  assert.match(html, /data-brutal="(focus|case)"/, `${route}: new design`);
  assert.doesNotMatch(html, /Design versions/, `${route}: no draft switcher on the real address`);
  console.log(`PASS ${route} (new)`);
}
const forcedOld = await fetch(`${base}/?v=old`, { headers: { cookie: "site-pick=new" } });
assert.doesNotMatch(await forcedOld.text(), /data-brutal=/, "?v=old must show the old design");
// Every load draws again, even for a visitor who was just shown one design.
const drawn = new Set();
for (let visit = 0; visit < 60; visit++) {
  // Also carries the 90-day cookie the first version of the split left behind, which must not stop the draw.
  const response = await fetch(base + "/", { headers: { cookie: "site-shown=new; site-version=new" } });
  assert.equal(response.status, 200);
  const html = await response.text();
  drawn.add(/data-brutal="focus"/.test(html) ? "new" : /id="hola"/.test(html) ? "old" : "neither");
}
assert.deepEqual([...drawn].sort(), ["new", "old"], "Page loads must be split between both designs");
console.log("PASS random split");
// A project page keeps the design that was last shown, however it is opened.
for (const shown of ["new", "old"]) {
  for (const dest of ["document", "empty"]) {
    for (let visit = 0; visit < 10; visit++) {
      const response = await fetch(base + "/works/taleka", { headers: { cookie: `site-shown=${shown}`, "sec-fetch-dest": dest } });
      assert.equal(response.status, 200);
      const html = await response.text();
      assert.equal(/data-brutal="case"/.test(html), shown === "new", `/works/taleka (${dest}) must stay in the ${shown} design`);
    }
  }
}
// Also when a design was picked with ?v= somewhere else since: the page the click came from wins.
for (const [shown, picked] of [["new", "old"], ["old", "new"]]) {
  const response = await fetch(base + "/works/taleka", { headers: { cookie: `site-shown=${shown}; site-pick=${picked}` } });
  assert.equal(response.status, 200);
  assert.equal(/data-brutal="case"/.test(await response.text()), shown === "new", `/works/taleka must stay in the ${shown} design`);
}
// The original-only pages leave a picked design alone.
const onlyOld = await fetch(base + "/experiences", { headers: { cookie: "site-shown=new; site-pick=new" } });
assert.equal(onlyOld.status, 200);
assert.doesNotMatch(onlyOld.headers.get("set-cookie") ?? "", /site-shown/, "/experiences must not change the design");
console.log("PASS projects keep the design shown");
// A shared link has its own picture, the same in both designs, and it is really there.
const pictures = new Set();
for (const route of ["/", "/works/ganesa-space", "/works/taleka", "/works/8ehradioitb", "/works/gep2025", "/works/spakbor-hills", "/works/meddocs-wjc"]) {
  const cards = [];
  for (const design of ["old", "new"]) {
    const html = await (await fetch(base + route, { headers: { cookie: `site-pick=${design}` } })).text();
    cards.push([...html.matchAll(/<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]*)"/g)].map(([, name, value]) => `${name}=${value}`));
  }
  assert.deepEqual(cards[0], cards[1], `${route}: same share card in both designs`);
  const picture = (name) => cards[0].filter((tag) => tag.startsWith(`${name}=`)).map((tag) => tag.slice(name.length + 1));
  const [image, ...extra] = picture("og:image");
  assert.ok(image && !extra.length, `${route}: one share picture`);
  assert.equal(picture("twitter:image").length, 1, `${route}: share picture on X`);
  const { pathname, search } = new URL(image);
  const response = await fetch(base + pathname + search);
  assert.equal(response.status, 200, `${route}: ${pathname}`);
  assert.equal(response.headers.get("content-type"), "image/png");
  pictures.add(pathname);
}
assert.equal(pictures.size, 7, "Every shared page needs its own picture");
console.log("PASS share cards");
const notFound = await fetch(base + "/nonexistent-performance-check");
assert.equal(notFound.status, 404);
const chatbot = await fetch(base + "/chatbot", { redirect: "manual" });
assert.equal(chatbot.status, 307);
assert.match(chatbot.headers.get("location"), /^https:\/\/pablonification-rag-gemini2-0-pablo\.hf\.space\//);
console.log(`Initial home JavaScript: ${(initialBytes / 1e6).toFixed(2)} MB (uncompressed)`);
