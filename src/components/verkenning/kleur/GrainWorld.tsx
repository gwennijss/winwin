"use client";

import { useEffect, useRef } from "react";
import { FRAGMENT, VERTEX, hexToRgb } from "./shader";

/** The three violets of the world, from the brand palette. */
export const WORLD = {
  dark: "#1D0F66",
  main: "#593CFF",
  light: "#C9C0FF",
} as const;

export type WorldSettings = {
  /** Width of the grain in CSS pixels: about 2 is coarse like the reference, 0.9 fine. */
  grain?: number;
  /** How far the flow pushes the gradient around. */
  flow?: number;
  /** How fast the flow moves. */
  speed?: number;
  /** How fast the grain shifts; 0 keeps it still, like print. */
  boil?: number;
  /** Shifts the noise, so two worlds side by side can differ or match. */
  seed?: number;
  /**
   * The part of the frame the gradient runs over, from the top (0) to the
   * bottom (1). Narrow it to where the windows are, so each runs from dark to light.
   */
  band?: [number, number];
  /** How far apart the two inks are: 0.24 is soft, 0.36 hard like print. */
  spread?: number;
  /** 0: specks. 1: a maze of thin worms, as in the reference. */
  maze?: number;
  /** Other inks than the three violets, e.g. for a printed black. */
  colors?: { dark: string; main: string; light: string };
};

type Props = WorldSettings & { className?: string };

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
  }
  return shader;
}

/**
 * The violet, grainy, flowing world, filling its parent. It only animates
 * while it is on screen, and holds still for people who ask for less motion.
 */
export function GrainWorld({
  className,
  grain = 1.6,
  flow = 0.35,
  speed = 0.05,
  boil = 0,
  seed = 0,
  band = [0, 1],
  spread = 0.24,
  maze = 0,
  colors = WORLD,
}: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ grain, flow, speed, boil, seed, band, spread, maze });
  useEffect(() => {
    settings.current = { grain, flow, speed, boil, seed, band, spread, maze };
  });
  // Read once, when the canvas is set up: the inks of a world do not change.
  const inks = useRef(colors);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const gl = el.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      res: at("uRes"),
      dpr: at("uDpr"),
      time: at("uTime"),
      grain: at("uGrain"),
      flow: at("uFlow"),
      speed: at("uSpeed"),
      boil: at("uBoil"),
      seed: at("uSeed"),
      band: at("uBand"),
      spread: at("uSpread"),
      maze: at("uMaze"),
    };
    gl.uniform3fv(at("uDark"), hexToRgb(inks.current.dark));
    gl.uniform3fv(at("uMain"), hexToRgb(inks.current.main));
    gl.uniform3fv(at("uLight"), hexToRgb(inks.current.light));

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const { width, height } = el.getBoundingClientRect();
      el.width = Math.max(1, Math.round(width * dpr));
      el.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, el.width, el.height);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Starts somewhere in the flow, so the first frame is not its plainest.
    const start = performance.now() - 40_000;
    const draw = () => {
      const s = settings.current;
      const time = reduced.matches ? 40 : (performance.now() - start) / 1000;
      gl.uniform2f(u.res, el.width, el.height);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.grain, s.grain);
      gl.uniform1f(u.flow, s.flow);
      gl.uniform1f(u.speed, s.speed);
      gl.uniform1f(u.boil, s.boil);
      gl.uniform1f(u.seed, s.seed);
      gl.uniform2f(u.band, s.band[0], s.band[1]);
      gl.uniform1f(u.spread, s.spread);
      gl.uniform1f(u.maze, s.maze);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let frame = 0;
    let visible = false;
    const loop = () => {
      draw();
      frame = visible && !reduced.matches ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const sizer = new ResizeObserver(() => {
      resize();
      draw();
    });
    sizer.observe(el);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    watcher.observe(el);
    reduced.addEventListener("change", wake);

    return () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      watcher.disconnect();
      reduced.removeEventListener("change", wake);
      // Not losing the context on purpose: in development React runs this
      // effect twice on the same canvas, and a lost context cannot be reused.
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return <canvas ref={canvas} className={className} aria-hidden />;
}
