/**
 * The light inside the block, as one fragment shader. Outside the block is
 * plain ground: nothing glows out. Inside, colours of light come in from the
 * middle one over the other, each with a soft, bright front, and the block is
 * lit from within: brighter at the top, light gathering along its inner edges.
 * Colours are mixed in linear light, so the blends stay clean, and a faint
 * dither keeps the gradients free of bands.
 */

export const LIGHT_VERTEX = /* glsl */ `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const LIGHT_FRAGMENT = /* glsl */ `
precision highp float;

uniform vec2 uRes;
uniform float uDpr;
/** The block: centre and half size, in device pixels, y up. */
uniform vec4 uBlock;
uniform vec3 uGround;
/** The light that fills the block before the waves. */
uniform vec3 uBase;
/** Up to three waves of new light, oldest first. A radius of 0 is no wave. */
uniform vec3 uWaveColor[3];
uniform float uWaveR[3];
/** How wide the light along the inner edges is, in CSS pixels. */
uniform float uRim;
/** How strong the grain over the light is; 0 is none. */
uniform float uGrain;
/** Seconds, to let the grain flicker like film. */
uniform float uTime;

vec3 toLin(vec3 c) { return pow(c, vec3(2.2)); }
vec3 toSrgb(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 p = gl_FragCoord.xy;
  vec2 d = p - uBlock.xy;
  vec2 q = abs(d) - uBlock.zw;
  float outside = max(q.x, q.y);
  // One pixel of soft edge, so the block's sides are clean, not jagged.
  float coverage = clamp(0.5 - outside, 0.0, 1.0);
  if (coverage <= 0.0 || uBlock.z < 0.5 || uBlock.w < 0.5) {
    gl_FragColor = vec4(uGround, 1.0);
    return;
  }

  // Where this pixel is in the block: -1 to 1 both ways, 1 at the top.
  vec2 n = d / uBlock.zw;
  // A rounded-square distance from the middle: the front of a wave reaches
  // every side at the same moment, whatever the block's format.
  float dist = pow(pow(abs(n.x), 4.0) + pow(abs(n.y), 4.0), 0.25);

  vec3 col = toLin(uBase);
  for (int i = 0; i < 3; i++) {
    float r = uWaveR[i];
    if (r <= 0.0) continue;
    vec3 wc = toLin(uWaveColor[i]);
    // Light spreads as it goes: the front softens the further it gets.
    float feather = 0.22 + 0.3 * r;
    float cover = 1.0 - smoothstep(r - feather, r, dist);
    col = mix(col, wc, cover);
    // The front itself is brighter, a band of the new colour turning white,
    // and it fades out as it reaches the sides.
    float band = exp(-pow((dist - (r - feather * 0.45)) / (feather * 0.42), 2.0));
    float fade = 1.0 - smoothstep(0.85, 1.5, r);
    col += (wc * 0.55 + vec3(0.18)) * band * 0.55 * fade;
  }

  // Lit from above, like the plane in the video that catches the light.
  float top = n.y * 0.5 + 0.5;
  col *= mix(0.72, 1.1, smoothstep(0.0, 1.0, top));
  // A wide, soft key light high up and a little to the left.
  vec2 k = (n - vec2(-0.3, 0.75)) * vec2(0.75, 1.1);
  col += col * 0.35 * exp(-dot(k, k) * 1.4);
  // Light gathering along the inner edges, strongest at the top edge.
  // A width of 0 leaves it out.
  if (uRim > 0.0) {
    float edge = -outside / uDpr;
    float rim = exp(-edge / uRim);
    col += (col * 0.9 + vec3(0.03)) * rim * mix(0.35, 1.0, top);
  }

  // Grain: fine specks of light and dark over the light, changing a dozen
  // times a second like film. Strongest in the middle tones.
  if (uGrain > 0.0) {
    vec2 cell = floor(p / (1.3 * uDpr));
    float frame = floor(uTime * 12.0);
    float g = hash(cell + vec2(frame * 17.0, frame * 31.0)) - 0.5;
    float mid = 1.0 - abs(dot(toSrgb(col), vec3(0.33)) - 0.5) * 1.2;
    col *= 1.0 + g * uGrain * mid;
  }

  vec3 srgb = toSrgb(col);
  srgb += (hash(p) - 0.5) / 255.0;
  gl_FragColor = vec4(mix(uGround, srgb, coverage), 1.0);
}
`;

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
