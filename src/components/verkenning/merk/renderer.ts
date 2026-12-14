"use client";

import { LIGHT_FRAGMENT, LIGHT_VERTEX, hexToRgb } from "../licht/lightShader";
import { C, VIOLET_LIGHT } from "./tokens";

/**
 * One WebGL renderer for every light surface on the page. A browser allows
 * only a handful of WebGL contexts at once, and a page of cards needs dozens
 * of surfaces, so each surface is a plain 2D canvas: every frame the shared
 * renderer draws the light for each visible surface and copies it across.
 */

export type SurfaceOptions = {
  colors?: string[];
  /** Seconds between two shades. */
  period?: number;
  /** How long one wave takes, as a multiple of the period. */
  overlap?: number;
  grain?: number;
  /** Seconds added to the clock, so surfaces side by side do not change in step. */
  phase?: number;
};

type Target = Required<SurfaceOptions> & { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; visible: boolean };

/** The largest size the light is rendered at; larger surfaces are scaled up from it. */
const MAX = 1400;
const REACH = 1.75;
const spread = (u: number) => 1 - Math.pow(1 - u, 2.6);

let gl: WebGLRenderingContext | null = null;
let glCanvas: HTMLCanvasElement | null = null;
const u: Record<string, WebGLUniformLocation | null> = {};
const targets = new Set<Target>();
let frame = 0;
const start = typeof performance !== "undefined" ? performance.now() : 0;

function compile(g: WebGLRenderingContext, type: number, source: string) {
  const shader = g.createShader(type)!;
  g.shaderSource(shader, source);
  g.compileShader(shader);
  if (!g.getShaderParameter(shader, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(shader));
  return shader;
}

function init() {
  if (gl) return gl;
  glCanvas = document.createElement("canvas");
  glCanvas.width = MAX;
  glCanvas.height = MAX;
  gl = glCanvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, LIGHT_VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, LIGHT_FRAGMENT));
  gl.linkProgram(program);
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  for (const name of ["uRes", "uDpr", "uBlock", "uGround", "uBase", "uWaveColor", "uWaveR", "uRim", "uGrain", "uTime"]) {
    u[name] = gl.getUniformLocation(program, name);
  }
  gl.uniform3fv(u.uGround, hexToRgb(C.ink));
  gl.uniform1f(u.uRim, 0);
  return gl;
}

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function draw(t: Target, now: number) {
  const g = gl!;
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  const cw = Math.max(1, Math.round(t.canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(t.canvas.clientHeight * dpr));
  if (t.canvas.width !== cw || t.canvas.height !== ch) {
    t.canvas.width = cw;
    t.canvas.height = ch;
  }
  const s = Math.min(1, MAX / Math.max(cw, ch));
  const rw = Math.max(1, Math.round(cw * s));
  const rh = Math.max(1, Math.round(ch * s));
  const time = reduced() ? 0 : now + t.phase;
  const n = t.colors.length;
  const dur = t.period * t.overlap;
  const newest = Math.floor(time / t.period);
  let base = 0;
  const waves: { color: string; r: number }[] = [];
  for (let k = Math.max(1, newest - 3); k <= newest; k++) {
    const p = (time - k * t.period) / dur;
    if (p >= 1) base = k;
    else if (p >= 0) waves.push({ color: t.colors[k % n], r: spread(p) * REACH });
  }
  const live = waves.slice(-3);
  while (live.length < 3) live.unshift({ color: t.colors[0], r: 0 });

  g.viewport(0, 0, rw, rh);
  g.uniform2f(u.uRes, rw, rh);
  g.uniform1f(u.uDpr, dpr * s);
  // The block is the whole surface, a pixel bigger so its edge never shows.
  g.uniform4f(u.uBlock, rw / 2, rh / 2, rw / 2 + 1, rh / 2 + 1);
  g.uniform3fv(u.uBase, hexToRgb(t.colors[((base % n) + n) % n]));
  g.uniform3fv(u.uWaveColor, live.flatMap((w) => hexToRgb(w.color)));
  g.uniform1fv(u.uWaveR, live.map((w) => w.r));
  g.uniform1f(u.uGrain, t.grain);
  g.uniform1f(u.uTime, time);
  g.drawArrays(g.TRIANGLES, 0, 3);
  t.ctx.drawImage(glCanvas!, 0, MAX - rh, rw, rh, 0, 0, cw, ch);
}

function loop() {
  const now = (performance.now() - start) / 1000;
  let any = false;
  for (const t of targets) {
    if (!t.visible) continue;
    // A visible surface keeps the loop going even while it has no size yet,
    // such as a block that is about to grow out of nothing.
    any = true;
    if (t.canvas.clientWidth < 1 || t.canvas.clientHeight < 1) continue;
    draw(t, now);
  }
  frame = any && !reduced() ? requestAnimationFrame(loop) : 0;
}

function wake() {
  if (!frame) frame = requestAnimationFrame(loop);
}

/** Starts drawing light into a canvas; returns a function that stops it. */
export function attachSurface(canvas: HTMLCanvasElement, options: SurfaceOptions = {}) {
  if (!init()) return () => {};
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const target: Target = {
    canvas,
    ctx,
    visible: false,
    colors: options.colors ?? VIOLET_LIGHT,
    period: options.period ?? 2.4,
    overlap: options.overlap ?? 1.6,
    grain: options.grain ?? 0.3,
    phase: options.phase ?? 0,
  };
  targets.add(target);
  // One frame straight away, even off screen, so a still page (print, PDF) shows its light.
  requestAnimationFrame(() => {
    if (canvas.clientWidth >= 1 && canvas.clientHeight >= 1) draw(target, (performance.now() - start) / 1000);
  });
  const watcher = new IntersectionObserver(([entry]) => {
    target.visible = entry.isIntersecting;
    if (target.visible) {
      // Draw at once, so a surface never shows up empty.
      draw(target, (performance.now() - start) / 1000);
      wake();
    }
  });
  watcher.observe(canvas);
  return () => {
    watcher.disconnect();
    targets.delete(target);
  };
}
