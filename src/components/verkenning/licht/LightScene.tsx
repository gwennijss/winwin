"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { STATES, WORD, wordDistance, type Pose } from "@/components/winwin-logo/geometry";
import { BURST, GLIDE } from "@/components/winwin-logo/motion";
import { NONE } from "../kleur/poses";
import { GROUND } from "../kleur/WindowScene";
import type { Letter } from "../kleur/letters";
import { LIGHT_FRAGMENT, LIGHT_VERTEX, hexToRgb } from "./lightShader";

/**
 * Light instead of paint, after the room in the Hotline Bling video: the
 * block is filled with coloured light, and each new colour comes in from the
 * middle over the one before, with a soft bright front. Everything happens
 * inside the block; around it is just black.
 */

/** Light in many colours, starting and ending on the violet. */
export const SPECTRUM = ["#593CFF", "#FF2E8A", "#1F5BFF", "#A6FF2E", "#FF6A1F"];
/** Only the violet, in the shades the light can take. */
export const VIOLETS = ["#593CFF", "#9A86FF", "#3A1FD9", "#7B5CFF", "#4A2AF0"];

type Props = {
  stage: { w: number; h: number };
  colors: string[];
  /** Seconds between the start of one colour and the next. */
  period?: number;
  /**
   * How long one wave takes, as a multiple of the period. Above 1, the next
   * colour already comes in before the last has filled the block.
   */
  overlap?: number;
  /** The block's size when it stands alone, in stage units. */
  size?: { w: number; h: number };
  /** Words around the block, moving through the formats. */
  letters?: Letter[];
  /** How large the lockup is in the frame, when there are words. */
  scale?: number;
  /** Width of the light along the inner edges, in CSS pixels. */
  rim?: number;
  className?: string;
};

/** How far a wave's front travels: past the corners, with its soft edge. */
const REACH = 1.75;
/** Fast out of the middle, slow as it fills: light switching on. */
const spread = (u: number) => 1 - Math.pow(1 - u, 2.6);

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
  return shader;
}

export function LightScene({
  stage,
  colors,
  period = 2.8,
  overlap = 1.5,
  size = { w: 460, h: 460 },
  letters,
  scale = 1,
  rim = 14,
  className,
}: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const leftWord = useRef<SVGGElement>(null);
  const rightWord = useRef<SVGGElement>(null);
  const props = useRef({ colors, period, overlap, size, letters, scale, rim, stage });
  useEffect(() => {
    props.current = { colors, period, overlap, size, letters, scale, rim, stage };
  });

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const gl = el.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;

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
    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      res: at("uRes"),
      dpr: at("uDpr"),
      block: at("uBlock"),
      ground: at("uGround"),
      base: at("uBase"),
      waveColor: at("uWaveColor"),
      waveR: at("uWaveR"),
      rim: at("uRim"),
    };
    gl.uniform3fv(u.ground, hexToRgb(GROUND));

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const { width, height } = el.getBoundingClientRect();
      el.width = Math.max(1, Math.round(width * dpr));
      el.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, el.width, el.height);
    };

    // The block's format, when there are words: nothing between them, then
    // it grows out of the space and goes through its formats, then goes.
    const pose: Pose = { ...NONE };
    const shape = gsap.timeline({ repeat: -1, paused: true });
    if (props.current.letters) {
      shape
        .to(pose, { ...STATES.square, rot: 0, duration: 1.1, ease: BURST }, 2)
        .to(pose, { ...STATES.portrait, duration: 1.3, ease: GLIDE }, 5.2)
        .to(pose, { ...STATES.landscape, duration: 1.4, ease: GLIDE }, 8.8)
        .to(pose, { ...STATES.square, duration: 1.2, ease: GLIDE }, 12.4)
        .to(pose, { ...NONE, duration: 1.0, ease: GLIDE }, 15.4)
        .to({}, { duration: 1.6 });
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    const draw = () => {
      const s = props.current;
      const t = reduced.matches ? 0 : (performance.now() - start) / 1000;
      const n = s.colors.length;
      const dur = s.period * s.overlap;

      // Which waves are on their way, oldest first; the newest one that has
      // finished is what fills the block underneath them.
      const newest = Math.floor(t / s.period);
      let base = 0;
      const waves: { color: string; r: number }[] = [];
      for (let k = Math.max(1, newest - 3); k <= newest; k++) {
        const u = (t - k * s.period) / dur;
        if (u >= 1) base = k;
        else if (u >= 0) waves.push({ color: s.colors[k % n], r: spread(u) * REACH });
      }
      const live = waves.slice(-3);
      while (live.length < 3) live.unshift({ color: s.colors[0], r: 0 });

      // The block, in device pixels with y up.
      const k = el.width / s.stage.w;
      const cx = (s.stage.w / 2) * k;
      const cy = el.height - (s.stage.h / 2) * k;
      let hw: number;
      let hh: number;
      if (s.letters) {
        hw = ((pose.w * s.scale) / 2) * k;
        hh = ((pose.h * s.scale) / 2) * k;
        const reach = (wordDistance(pose) / 2) * s.scale;
        const y = s.stage.h / 2 - (WORD.height / 2) * s.scale;
        leftWord.current?.setAttribute("transform", `translate(${s.stage.w / 2 - reach - WORD.width * s.scale} ${y}) scale(${s.scale})`);
        rightWord.current?.setAttribute("transform", `translate(${s.stage.w / 2 + reach} ${y}) scale(${s.scale})`);
      } else {
        hw = (s.size.w / 2) * k;
        hh = (s.size.h / 2) * k;
      }

      gl.uniform2f(u.res, el.width, el.height);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform4f(u.block, cx, cy, hw, hh);
      gl.uniform3fv(u.base, hexToRgb(s.colors[base % n]));
      gl.uniform3fv(u.waveColor, live.flatMap((w) => hexToRgb(w.color)));
      gl.uniform1fv(u.waveR, live.map((w) => w.r));
      gl.uniform1f(u.rim, s.rim * (s.letters ? 0.45 : 1));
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
      if (visible && !reduced.matches) {
        shape.resume();
        wake();
      } else {
        shape.pause();
      }
    });
    watcher.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      shape.kill();
      sizer.disconnect();
      watcher.disconnect();
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    };
  }, []);

  const word = (ref: typeof leftWord) => (
    <g ref={ref} fill="#F3F6FF">
      {letters?.map((l) => <path key={l.name} d={l.d} />)}
    </g>
  );

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`} style={{ aspectRatio: `${stage.w} / ${stage.h}`, background: GROUND }}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
      {letters && (
        <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${stage.w} ${stage.h}`} role="img" aria-label="Win Win">
          {word(leftWord)}
          {word(rightWord)}
        </svg>
      )}
    </div>
  );
}
