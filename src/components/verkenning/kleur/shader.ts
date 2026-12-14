/**
 * The violet world behind the block, as one fragment shader.
 *
 * Two things make it up. A gradient from dark at the top, through the main
 * violet, to light at the bottom, which slowly flows: the height is pushed
 * around by noise that is itself pushed around by noise. And a grain like the
 * TOO MUCH reference, a risograph-like dither: between each two neighbouring
 * colours of the gradient, every pixel picks one or the other, by comparing
 * how far it is between them with a pattern of fine, winding worms. Halfway,
 * the worms make a maze; near either colour, they break into specks.
 */

export const VERTEX = /* glsl */ `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const FRAGMENT = /* glsl */ `
precision highp float;

uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
/** Width of the grain, in CSS pixels. */
uniform float uGrain;
/** How far the gradient is pushed around by the flow. */
uniform float uFlow;
/** How fast the flow moves. */
uniform float uSpeed;
/** How fast the grain itself shifts; 0 keeps it still, like print. */
uniform float uBoil;
uniform float uSeed;
/** Where the gradient starts and ends, from the top of the frame (0) to the bottom (1). */
uniform vec2 uBand;
/** How far apart the two inks are, in steps of the gradient. */
uniform float uSpread;
/**
 * 0: the worms are specks pulled long. 1: they are lines, a maze of thin
 * worms as in the reference, where the tone sets how thick they are.
 */
uniform float uMaze;
uniform vec3 uDark;
uniform vec3 uMain;
uniform vec3 uLight;

// Simplex noise in 3D, after Ashima Arts / Stefan Gustavson (MIT).
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float fbm(vec3 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += amp * snoise(p);
    p = p * 2.02 + vec3(17.0, 31.0, 0.0);
    amp *= 0.5;
  }
  return sum;
}

/** The gradient: 0 is the dark violet, 0.5 the main one, 1 the light one. */
vec3 palette(float x) {
  x = clamp(x, 0.0, 1.0);
  return x < 0.5 ? mix(uDark, uMain, x * 2.0) : mix(uMain, uLight, x * 2.0 - 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 css = gl_FragCoord.xy / uDpr;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y) * 1.1 + uSeed;
  float t = uTime * uSpeed;

  // The flow: noise warped by noise, so it swirls rather than drifts.
  vec2 q = vec2(fbm(vec3(p, t * 0.6)), fbm(vec3(p + vec2(5.2, 1.3), t * 0.6)));
  float r = fbm(vec3(p * 1.4 + 2.2 * q + vec2(1.7, 9.2), t));

  // Lightness: 0 is the dark violet, 1 the light one. Dark at the top.
  float L = ((1.0 - uv.y) - uBand.x) / (uBand.y - uBand.x) + uFlow * r;
  // Never quite one ink: the grain should be there everywhere, as in print.
  L = mix(0.05, 0.95, clamp(L, 0.0, 1.0));

  // Two inks, as in the reference: a little darker and a little lighter
  // than the gradient where this pixel is. The lightness decides how much of
  // each, so the top is mostly the darker ink and the bottom the lighter one.
  vec3 deep = palette(L - uSpread);
  vec3 pale = palette(L + uSpread);

  // The worms: fine noise whose own coordinates are bent by noise of about
  // the same size, so each speck is pulled out into a short, winding worm.
  vec2 g = css / uGrain;
  float boil = uTime * uBoil;
  vec2 bend = vec2(snoise(vec3(g * 0.45, 3.1 + boil * 0.5)), snoise(vec3(g * 0.45 + 40.0, 7.7 + boil * 0.5)));
  float n = snoise(vec3(g + bend * 1.45, boil));
  // Spread the noise out to roughly even odds, so that "halfway" really is
  // half of each ink.
  float specks = smoothstep(-0.55, 0.55, n);
  // Lines: the ridges of the noise, thicker the darker it gets.
  float lines = 1.0 - smoothstep(0.0, 0.62, abs(n));
  float ink = mix(step(specks, L), step(lines, L), uMaze);
  vec3 colour = mix(deep, pale, ink);
  gl_FragColor = vec4(colour, 1.0);
}
`;

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
