"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "@/components/OptimizedImage";
import type { Photo } from "../content";
import { useMeter, useSong } from "../useSong";
import { inksSwapped, onInks } from "./swap";
import s from "./focus.module.css";

/*
  A photo printed as a halftone: round dots on a turned grid, bigger where the
  photo has more to say. Two kinds of print:

  - ink (the default): two plates, white and blue. White dots carry the lights
    and blue dots carry the darks, and the mid greys are left bare. On the blue
    ground only the white plate shows; over white type only the blue one does,
    so the photo cuts into the letters it crosses.
  - light: one plate of lit dots for a black ground, blue in the dark parts and
    white in the bright ones, with a blue haze of the same picture behind them.
  - black: one plate of black ink for the paper, the way a newspaper prints.

  While the song plays the page's blue and black trade places, and so do the
  prints': blue dots go black, black ink goes blue, and the lit prints, now on a
  blue ground, become white dots with the photo's shadows in black behind them.

  While the song plays the dots also breathe a little with the low end, the way ink
  spreads on a heavier press. Nothing else moves.
*/

const VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D u_photo;
uniform vec2 u_size;   // the canvas, in pixels
uniform vec4 u_crop;   // the part of the photo that is shown
uniform vec4 u_tone;   // where each plate starts and stops printing
uniform vec2 u_fade;   // how far in from the edges the dots take to reach full size
uniform float u_dot;   // the gap between dots, in pixels
uniform float u_detail;
uniform float u_kind;   // 0 two inks, 1 light, 2 black ink
uniform float u_show;
uniform float u_beat;
uniform float u_swap;   // 1 while the blue and the black have traded places
out vec4 colour;

const vec3 BLUE = vec3(0.0706, 0.1882, 1.0);
const vec3 BLACK = vec3(0.039);

float brightness(vec2 at, float detail) {
  vec2 uv = u_crop.xy + at / u_size * u_crop.zw;
  return dot(textureLod(u_photo, uv, detail).rgb, vec3(0.2126, 0.7152, 0.0722));
}

// Dots shrink away to nothing towards the edges, so a print has no frame.
float edge(vec2 at) {
  vec2 inside = clamp(min(at, u_size - at) / (u_size * u_fade + 1.0), 0.0, 1.0);
  inside = inside * inside * (3.0 - 2.0 * inside);
  return inside.x * inside.y;
}

// One plate: a grid of dots turned to an angle. Returns how much of this spot it covers.
float plate(vec2 at, float angle, vec2 ramp, out float tone) {
  float c = cos(angle);
  float s = sin(angle);
  mat2 turn = mat2(c, s, -s, c);
  vec2 grid = turn * at / u_dot;
  vec2 cell = floor(grid) + 0.5;
  vec2 centre = (cell * turn) * u_dot;
  tone = brightness(centre, u_detail);
  float amount = clamp((tone - ramp.x) / (ramp.y - ramp.x), 0.0, 1.0);
  amount = amount * amount * (3.0 - 2.0 * amount) * edge(centre) * u_show * (1.0 + u_beat * 0.16);
  vec2 inside = grid - cell;
  float shape = 0.5 + 0.25 * (cos(6.2832 * inside.x) + cos(6.2832 * inside.y));
  float level = 1.02 - min(amount, 0.96) * 1.02;
  // The smallest dots thin out instead of stopping dead at one pixel.
  return clamp((shape - level) / max(fwidth(shape), 0.0001) + 0.5, 0.0, 1.0) * smoothstep(0.0, 0.09, amount);
}

void main() {
  vec2 at = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y);

  float tone;
  vec3 blueInk = mix(BLUE, BLACK, u_swap);
  vec3 blackInk = mix(BLACK, BLUE, u_swap);
  if (u_kind > 1.5) {
    float ink = plate(at, 0.7854, u_tone.xy, tone);
    colour = vec4(blackInk * ink, ink);
  } else if (u_kind > 0.5 && u_swap > 0.5) {
    float dots = plate(at, 0.7854, u_tone.xy, tone);
    float shade = (1.0 - smoothstep(0.0, 0.6, brightness(at, u_detail + 2.0))) * edge(at) * u_show * 0.86;
    colour = vec4(vec3(dots) + BLACK * shade * (1.0 - dots), dots + shade * (1.0 - dots));
  } else if (u_kind > 0.5) {
    float dots = plate(at, 0.7854, u_tone.xy, tone);
    vec3 lit = mix(BLUE, vec3(1.0), smoothstep(0.34, 0.8, tone));
    float haze = brightness(at, u_detail + 3.0) * edge(at) * u_show * (0.5 + u_beat * 0.12);
    colour = vec4(lit * dots + BLUE * haze * (1.0 - dots), dots + haze * (1.0 - dots));
  } else {
    float white = plate(at, 0.7854, u_tone.xy, tone);
    float blue = plate(at, 0.2618, u_tone.zw, tone) * (1.0 - white);
    colour = vec4(vec3(white) + blueInk * blue, white + blue);
  }
}`;

function build(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export type Tone = [number, number, number, number];

export default function Halftone({
  photo,
  sizes,
  priority,
  className,
  light = false,
  black = false,
  at = "50% 50%",
  zoom = 1,
  tone,
  fade = [0.16, 0.16],
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Lit dots for a black ground, instead of ink. */
  light?: boolean;
  /** Black ink for a paper ground, instead of white and blue. */
  black?: boolean;
  /** The part of the photo to keep when it is cropped, as "x% y%". */
  at?: string;
  /** How far to move in on that part. */
  zoom?: number;
  /** Where the plates start and stop printing, from 0 (black) to 1 (white). */
  tone?: Tone;
  /** How far in from the sides, and from the top and bottom, the print fades out. */
  fade?: [number, number];
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  // Filled in once the print is set up: what to do on each frame of the song, and when it stops.
  const print = useRef({ frame: (_beat: number) => {}, rest: () => {} });
  const { playing } = useSong();

  const kind = light ? 1 : black ? 2 : 0;
  const [from, to, darkFrom, darkTo] = tone ?? [[0.3, 0.66, 0.38, 0.08], [0.04, 0.78, 0, 0], [0.7, 0.12, 0, 0]][kind];
  const [fadeX, fadeY] = fade;

  useEffect(() => {
    const el = box.current;
    const sheet = canvas.current;
    const img = el?.querySelector("img");
    if (!el || !sheet || !img) return;

    const gl = sheet.getContext("webgl2", { antialias: false });
    const program = gl && build(gl);
    // Without it, the plain photo shows instead.
    if (!gl || !program) {
      el.dataset.flat = "true";
      return;
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const find = (name: string) => gl.getUniformLocation(program, `u_${name}`);
    const where = { size: find("size"), crop: find("crop"), dot: find("dot"), detail: find("detail"), show: find("show"), beat: find("beat"), swap: find("swap") };
    let ready = false;
    let visible = false;
    let show = still ? 1 : 0;
    let swell = 0;
    let ratio = 1;
    let frame = 0;

    gl.useProgram(program);
    // One triangle that covers the whole canvas.
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "corner");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.uniform4f(find("tone"), from, to, darkFrom, darkTo);
    gl.uniform2f(find("fade"), fadeX, fadeY);
    gl.uniform1f(find("kind"), kind);
    gl.uniform1f(where.swap, inksSwapped() ? 1 : 0);

    const draw = (beat: number) => {
      if (!ready) return;
      gl.uniform1f(where.show, show);
      gl.uniform1f(where.beat, beat);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const size = () => {
      if (!ready) return;
      ratio = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.round(el.clientWidth * ratio);
      const height = Math.round(el.clientHeight * ratio);
      if (!width || !height) return;
      sheet.width = width;
      sheet.height = height;
      gl.viewport(0, 0, width, height);
      // The photo covers the box, like `object-fit: cover`, anchored at `at`.
      const [x, y] = at.split(" ").map((value) => parseFloat(value) / 100);
      const shape = width / height / (img.naturalWidth / img.naturalHeight);
      const wide = Math.min(1, shape) / zoom;
      const tall = Math.min(1, 1 / shape) / zoom;
      const dot = (parseFloat(getComputedStyle(el).getPropertyValue("--dot")) || 7) * ratio;
      gl.uniform2f(where.size, width, height);
      gl.uniform4f(where.crop, (1 - wide) * x, (1 - tall) * y, wide, tall);
      gl.uniform1f(where.dot, dot);
      // Each dot reads a patch of the photo about its own size, so film grain does not make the dots jitter.
      gl.uniform1f(where.detail, Math.max(0, Math.log2((dot * wide * img.naturalWidth) / width) - 0.5));
      draw(0);
    };

    // The first time a print is seen its dots grow in.
    const develop = () => {
      if (!ready || !visible || show >= 1 || frame) return;
      const start = performance.now();
      const step = (time: number) => {
        const t = Math.min(1, (time - start) / 900);
        show = 1 - Math.pow(1 - t, 3);
        draw(0);
        frame = t < 1 ? requestAnimationFrame(step) : 0;
      };
      frame = requestAnimationFrame(step);
    };

    const load = () => {
      if (!img.complete || !img.naturalWidth) return;
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
      } catch {
        el.dataset.flat = "true";
        return;
      }
      ready = true;
      size();
      develop();
    };

    const lost = () => {
      ready = false;
      el.dataset.flat = "true";
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      develop();
    });
    const resizer = new ResizeObserver(size);
    watcher.observe(el);
    resizer.observe(el);
    img.addEventListener("load", load);
    sheet.addEventListener("webglcontextlost", lost);
    load();

    const offInks = onInks((swapped) => {
      gl.uniform1f(where.swap, swapped ? 1 : 0);
      draw(swell);
    });

    print.current = {
      frame: (beat) => {
        if (still || !visible) return;
        // Follow the low end slowly, so the dots swell and settle instead of twitching.
        swell += (beat - swell) * (beat > swell ? 0.22 : 0.06);
        draw(swell);
      },
      rest: () => {
        swell = 0;
        draw(0);
      },
    };

    return () => {
      print.current = { frame: () => {}, rest: () => {} };
      cancelAnimationFrame(frame);
      offInks();
      watcher.disconnect();
      resizer.disconnect();
      img.removeEventListener("load", load);
      sheet.removeEventListener("webglcontextlost", lost);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    };
  }, [at, zoom, kind, from, to, darkFrom, darkTo, fadeX, fadeY]);

  useMeter(useCallback((_bins: Uint8Array, beat: number) => print.current.frame(beat), []));
  useEffect(() => {
    if (!playing) print.current.rest();
  }, [playing]);

  return (
    <div ref={box} className={`${s.print} ${className ?? ""}`} data-black={black || undefined}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        priority={priority}
        className={s.printPhoto}
        style={{ aspectRatio: "auto", objectPosition: at }}
      />
      <canvas ref={canvas} className={s.printDots} aria-hidden="true" />
    </div>
  );
}
