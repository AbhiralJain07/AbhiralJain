"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import AboutMetricsGrid from "@/components/AboutMetricsGrid";
import ScrollTypewriter, { TypeSegment } from "@/components/ScrollTypewriter";
import { PROFILE, type Profile } from "@/lib/data";

interface ParticlePortraitScrollProps {
  profile?: Profile;
}

const DEFAULT_BIO = PROFILE.bio_text;

const HEADING_SEGMENTS: TypeSegment[] = [
  { text: "Turning coursework " },
  { text: "into practical software.", className: "italic font-normal" },
];

const LEADERSHIP_SEGMENTS: TypeSegment[] = [
  { text: "As " },
  { text: "President", className: "text-[#121212] font-medium" },
  {
    text: " (previously Research Team Lead) at EvolVIT, I lead the club's strategic direction, team operations, technical events, and industry collaborations focused on real-world problem-solving.",
  },
];

interface PortraitData {
  target: Float32Array;   // xyz formed portrait position
  scatter: Float32Array;  // xyz ambient floating position
  exit: Float32Array;     // xyz dispersed exit offset
  seed: Float32Array;     // xyz deterministic random seeds (stagger, size, phase)
  shade: Float32Array;    // ink darkness 0..1 (higher = darker/more prominent)
  depth: Float32Array;    // 0..1 parallax layer depth
  count: number;
}

const VERT = `
attribute vec3 aTarget;
attribute vec3 aScatter;
attribute vec3 aExit;
attribute vec3 aSeed;
attribute float aShade;
attribute float aDepth;

uniform float uProgress;   // 0..1 scroll progress through the sticky runway
uniform float uTime;
uniform float uDpr;
uniform float uAspect;
uniform vec2 uPointer;     // normalized -1..1
uniform float uPointerOn;
uniform float uScale;      // portrait scale in NDC height
uniform vec2 uCenterOffset; // assembled portrait center in NDC (-1..1)

varying float vAlpha;
varying float vInk;
varying float vTint;

float easeInOutCubic(float t) {
  return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

float easeOutQuart(float t) {
  return 1.0 - pow(1.0 - t, 4.0);
}

void main() {
  // Phase 1: Assemble (0.08 -> 0.52), staggered per particle for organic sweep
  float stagger = aSeed.x * 0.16;
  float formT = clamp((uProgress - (0.08 + stagger)) / 0.34, 0.0, 1.0);
  float form = easeInOutCubic(formT);

  // Phase 2: Disperse/exit (0.84 -> 1.00), after biography text & metric cards finish revealing
  float exitStagger = (aTarget.y * 0.08 + 0.08) + aSeed.y * 0.1;
  float exitT = clamp((uProgress - (0.84 + exitStagger * 0.25)) / 0.10, 0.0, 1.0);
  float disperse = easeOutQuart(exitT);

  // Ambient organic drift while floating/exiting
  vec3 drift = vec3(
    sin(uTime * (0.45 + aDepth * 0.55) + aSeed.z * 6.2831),
    cos(uTime * (0.38 + aDepth * 0.45) + aSeed.x * 6.2831),
    sin(uTime * 0.3 + aSeed.y * 6.2831)
  ) * 0.045;

  // Full-viewport NDC scatter coordinates (covers 100% of screen width & height on desktop AND mobile)
  vec2 scatterNDC = aScatter.xy;

  // Curved swirl during assembly in aspect-corrected space so arcs stay circular
  float swirlAmt = sin(form * 3.14159265) * (1.0 - disperse);
  float ang = swirlAmt * (aSeed.y - 0.5) * 2.2;
  float cs = cos(ang);
  float sn = sin(ang);
  vec2 sAspect = vec2(scatterNDC.x * uAspect, scatterNDC.y);
  vec2 swirled = vec2(sAspect.x * cs - sAspect.y * sn, sAspect.x * sn + sAspect.y * cs);
  scatterNDC = vec2(swirled.x / max(uAspect, 0.25), swirled.y);

  // Subtle ambient drift + scroll parallax across the full viewport
  scatterNDC += drift.xy * vec2(1.4 / max(uAspect, 0.5), 1.4) * (1.0 - form * 0.85);
  scatterNDC.y += (uProgress - 0.3) * (0.2 + aDepth * 0.35) * (1.0 - form);

  // Formed portrait position (world space -> tilted around its own center -> projected to slot)
  vec3 targetP = aTarget + drift * 0.09 * form * (1.0 - disperse);
  vec2 relPtr = clamp(uPointer - uCenterOffset, -1.0, 1.0);
  float yaw = relPtr.x * 0.22 * uPointerOn * form * (1.0 - disperse);
  float pitch = -relPtr.y * 0.14 * uPointerOn * form * (1.0 - disperse);
  float cy = cos(yaw), sy = sin(yaw);
  float cp = cos(pitch), sp = sin(pitch);
  vec3 rot = vec3(cy * targetP.x + sy * targetP.z, targetP.y, -sy * targetP.x + cy * targetP.z);
  targetP = vec3(rot.x, cp * rot.y - sp * rot.z, sp * rot.y + cp * rot.z);

  float persp = 3.2 / (3.2 - targetP.z * 0.55);
  vec2 targetNDC = vec2((targetP.x * persp * uScale) / uAspect, targetP.y * persp * uScale) + uCenterOffset;

  // Blend smoothly from full-viewport scatter directly into the portrait slot
  vec2 screen = mix(scatterNDC, targetNDC, form);

  // Disperse smoothly outward across the entire viewport (never shrunk by uScale)
  screen += (aExit.xy * vec2(1.15 / max(uAspect, 0.55), 1.05) + vec2(0.0, 0.22 + aDepth * 0.38)) * disperse;

  // Subtle cursor repulsion when hovering assembled portrait
  vec2 toPtr = screen - uPointer;
  float ptrDistSq = dot(toPtr, toPtr);
  float repel = exp(-ptrDistSq * 22.0) * uPointerOn * form * (1.0 - disperse);
  screen += normalize(toPtr + 0.0001) * repel * 0.06;

  gl_Position = vec4(screen, 0.0, 1.0);

  // Adapt point size & ambient density cleanly on narrow portrait/mobile viewports
  float isNarrow = smoothstep(0.95, 0.5, uAspect);
  float pScale = mix(1.0, persp, form);
  float ambientSize = mix(1.8 + aDepth * 2.1, 1.25 + aDepth * 1.35, isNarrow);
  float formedSize = mix(1.25 + aShade * 1.45, 1.0 + aShade * 1.15, isNarrow);
  float baseSize = mix(ambientSize, formedSize, form);
  baseSize *= 1.0 + disperse * 0.7;
  gl_PointSize = max(1.0, baseSize * uDpr * pScale);

  // Ink darkness & opacity (airy across full mobile screen, crisp charcoal ink once formed)
  float ambientAlpha = mix(0.16 + aDepth * 0.28, 0.10 + aDepth * 0.19, isNarrow);
  float formedAlpha = clamp(aShade * 0.94, 0.0, 0.96);
  vAlpha = mix(ambientAlpha, formedAlpha, form) * (1.0 - disperse * 0.92);
  vInk = mix(0.35 + aDepth * 0.25, aShade, form);
  // Subtle cool graphite glint near cursor
  vTint = repel;
}
`;

const FRAG = `
precision mediump float;
varying float vAlpha;
varying float vInk;
varying float vTint;

void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.18, d);
  // Archival charcoal-ink on warm #fbfaf7 paper
  vec3 inkLight = vec3(0.42, 0.41, 0.39);
  vec3 inkDark = vec3(0.06, 0.06, 0.07);
  vec3 color = mix(inkLight, inkDark, vInk);
  color = mix(color, vec3(0.05, 0.32, 0.38), vTint * 0.5);
  float a = soft * vAlpha;
  gl_FragColor = vec4(color * a, a);
}
`;

function mulberry(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildPortraitData(image: HTMLImageElement, count: number, sampleWidth: number): PortraitData {
  const natW = image.naturalWidth || image.width;
  const natH = image.naturalHeight || image.height;
  const cropH = Math.max(1, Math.round(natH * 0.65));
  const sw = Math.max(80, sampleWidth);
  const sh = Math.max(80, Math.round((sw * cropH) / natW));

  const off = document.createElement("canvas");
  off.width = sw;
  off.height = sh;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D context unavailable");

  ctx.drawImage(image, 0, 0, natW, cropH, 0, 0, sw, sh);
  const data = ctx.getImageData(0, 0, sw, sh).data;
  const totalPx = sw * sh;

  const luma = new Float32Array(totalPx);
  const isDark = new Uint8Array(totalPx);
  for (let i = 0; i < totalPx; i++) {
    const o = i * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const a = data[o + 3];
    luma[i] = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (a < 24 || Math.max(r, g, b) <= 16) isDark[i] = 1;
  }

  // Border-connected flood-fill to remove pure black background while keeping dark hair/eyes
  const bg = new Uint8Array(totalPx);
  const queue = new Int32Array(totalPx);
  let qh = 0;
  let qt = 0;
  const push = (idx: number) => {
    if (!bg[idx] && isDark[idx]) {
      bg[idx] = 1;
      queue[qt++] = idx;
    }
  };
  for (let x = 0; x < sw; x++) {
    push(x);
    push((sh - 1) * sw + x);
  }
  for (let y = 0; y < sh; y++) {
    push(y * sw);
    push(y * sw + sw - 1);
  }
  while (qh < qt) {
    const idx = queue[qh++];
    const x = idx % sw;
    const y = (idx - x) / sw;
    if (x > 0) push(idx - 1);
    if (x < sw - 1) push(idx + 1);
    if (y > 0) push(idx - sw);
    if (y < sh - 1) push(idx + sw);
  }

  // 2-pass Chamfer distance transform for 3D relief depth + silhouette rim
  const INF = 1e6;
  const dist = new Float32Array(totalPx);
  for (let i = 0; i < totalPx; i++) dist[i] = bg[i] ? 0 : INF;
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const i = y * sw + x;
      let d = dist[i];
      if (x > 0) d = Math.min(d, dist[i - 1] + 1);
      if (y > 0) {
        d = Math.min(d, dist[i - sw] + 1);
        if (x > 0) d = Math.min(d, dist[i - sw - 1] + 1.414);
        if (x < sw - 1) d = Math.min(d, dist[i - sw + 1] + 1.414);
      }
      dist[i] = d;
    }
  }
  let maxDist = 1;
  for (let y = sh - 1; y >= 0; y--) {
    for (let x = sw - 1; x >= 0; x--) {
      const i = y * sw + x;
      let d = dist[i];
      if (x < sw - 1) d = Math.min(d, dist[i + 1] + 1);
      if (y < sh - 1) {
        d = Math.min(d, dist[i + sw] + 1);
        if (x < sw - 1) d = Math.min(d, dist[i + sw + 1] + 1.414);
        if (x > 0) d = Math.min(d, dist[i + sw - 1] + 1.414);
      }
      dist[i] = d;
      if (!bg[i] && d > maxDist) maxDist = d;
    }
  }

  // Collect foreground indices & bounds
  let fgTotal = 0;
  for (let i = 0; i < totalPx; i++) if (!bg[i]) fgTotal++;
  const fgIdx = new Int32Array(fgTotal);
  let cur = 0;
  let minX = sw, maxX = 0, minY = sh, maxY = 0;
  let hxs = 0, hys = 0, hc = 0;
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const i = y * sw + x;
      if (bg[i]) continue;
      fgIdx[cur++] = i;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      if (y < sh * 0.34) {
        hxs += x;
        hys += y;
        hc++;
      }
    }
  }

  const rand = mulberry(19);
  for (let i = fgTotal - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = fgIdx[i];
    fgIdx[i] = fgIdx[j];
    fgIdx[j] = tmp;
  }

  const spanY = Math.max(1, maxY - minY);
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const unitScale = 1.68 / spanY;
  const headCX = hc ? hxs / hc / sw : 0.43;
  const headCY = hc ? hys / hc / sh : 0.19;

  const target = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const exit = new Float32Array(count * 3);
  const seed = new Float32Array(count * 3);
  const shade = new Float32Array(count);
  const depth = new Float32Array(count);

  const rimRadius = Math.max(2.0, sw * 0.01);

  for (let p = 0; p < count; p++) {
    const idx = fgIdx[p % fgTotal];
    const x = idx % sw;
    const y = (idx - x) / sw;
    const jx = x + (rand() - 0.5);
    const jy = y + (rand() - 0.5);

    const o = p * 3;
    const nd = Math.min(1, dist[idx] / Math.max(10, maxDist * 0.55));
    const bodyDome = Math.sqrt(Math.max(0, 1 - (1 - nd) * (1 - nd)));
    const hx = (x / sw - headCX) / 0.18;
    const hy = (y / sh - headCY) / 0.18;
    const faceDome = Math.exp(-(hx * hx + hy * hy));
    const tz = bodyDome * 0.24 + faceDome * 0.14 + (1 - luma[idx]) * 0.04 - 0.1;

    target[o] = (jx - cx) * unitScale;
    target[o + 1] = -(jy - cy) * unitScale;
    target[o + 2] = tz;

    // Full-viewport NDC scatter coordinates (-1.18..1.18) with natural edge bleed
    // so particles collect from the entire page on mobile, tablet, and desktop
    scatter[o] = (rand() - 0.5) * 2.36;
    scatter[o + 1] = (rand() - 0.5) * 2.36;
    scatter[o + 2] = (rand() - 0.5) * 1.8;

    // Dispersal vector in aspect-neutral NDC units (spreads outward across the full viewport)
    const eAng = Math.atan2(target[o + 1], target[o]) + (rand() - 0.5) * 0.9;
    const eDist = 0.45 + rand() * 1.55;
    exit[o] = Math.cos(eAng) * eDist;
    exit[o + 1] = Math.sin(eAng) * eDist * 0.9 + 0.16;
    exit[o + 2] = (rand() - 0.5) * 1.2;

    seed[o] = rand();
    seed[o + 1] = rand();
    seed[o + 2] = rand();
    depth[p] = rand();

    // Ink shading on cream paper: dark features (hair, eyebrows, pupils, dark plaid)
    // render richer ink; highlights stay airy so the paper breathes through!
    const l = luma[idx];
    const xl = Math.max(0, x - 1);
    const xr = Math.min(sw - 1, x + 1);
    const yt = Math.max(0, y - 1);
    const yb = Math.min(sh - 1, y + 1);
    const gx = luma[y * sw + xr] - luma[y * sw + xl];
    const gy = luma[yb * sw + x] - luma[yt * sw + x];
    const edge = Math.min(1, Math.hypot(gx, gy) * 3.4);
    const rim = Math.max(0, 1 - dist[idx] / rimRadius);

    const fx = (x / sw - headCX) / 0.23;
    const fy = (y / sh - headCY) / 0.21;
    const face = Math.exp(-(fx * fx + fy * fy));

    // Invert luminance gently for charcoal-on-cream stipple
    const rawInk = (1.0 - l) * (0.76 + 0.34 * face);
    const yn = (y - minY) / spanY;
    const hemT = Math.min(1, Math.max(0, (yn - 0.7) / 0.3));
    const hem = 1.0 - hemT * hemT * (3 - 2 * hemT);

    shade[p] = Math.min(1, Math.max(0.06, rawInk * 0.88 + edge * (0.28 + 0.32 * face) + rim * 0.35)) * hem;
  }

  return { target, scatter, exit, seed, shade, depth, count };
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
}

export default function ParticlePortraitScroll({
  profile = PROFILE,
}: ParticlePortraitScrollProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const portraitSlotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const linkCanvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"intro" | "forming" | "lock" | "exit">("intro");
  const [progressPct, setProgressPct] = useState(0);
  const [particleLabel, setParticleLabel] = useState("52,000");
  const [reduced, setReduced] = useState(false);

  const introSegments = useMemo<TypeSegment[]>(
    () => [{ text: profile.bio_text || DEFAULT_BIO }],
    [profile.bio_text]
  );

  // Scroll progress synced for About typewriter text & metric cards
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  const bioBadgeOpacity = useTransform(smoothProgress, [0.22, 0.32], [0, 1]);
  const bioBadgeY = useTransform(smoothProgress, [0.22, 0.32], [12, 0]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const runway = runwayRef.current;
    const portraitSlot = portraitSlotRef.current;
    const linkCanvas = linkCanvasRef.current;
    if (!canvas || !runway) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!gl) return;

    let cancelled = false;
    let raf = 0;
    let smoothedProgress = reduced ? 0.62 : 0;
    let targetProgress = reduced ? 0.62 : 0;
    let lastPhase = "";
    let lastPct = -1;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };

    const isMobile = window.innerWidth < 640;
    const particleCount = isMobile ? 22000 : 52000;
    const sampleWidth = isMobile ? 165 : 240;
    setParticleLabel(isMobile ? "22,000" : "52,000");

    // Lightweight 2D agent-network constellation nodes (fades out once portrait forms)
    const linkCtx = linkCanvas && !reduced ? linkCanvas.getContext("2d") : null;
    const nodeCount = isMobile ? 22 : 42;
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
    }));

    const vert = compile(gl, gl.VERTEX_SHADER, VERT);
    const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vert || !frag || !program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const uProgress = gl.getUniformLocation(program, "uProgress");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uDpr = gl.getUniformLocation(program, "uDpr");
    const uAspect = gl.getUniformLocation(program, "uAspect");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uPointerOn = gl.getUniformLocation(program, "uPointerOn");
    const uScale = gl.getUniformLocation(program, "uScale");
    const uCenterOffset = gl.getUniformLocation(program, "uCenterOffset");

    let count = 0;
    let dpr = 1;
    let width = 1;
    let height = 1;
    let portraitScale = 0.72;
    const centerOffset = { x: 0, y: 0 };

    const updatePortraitLayout = () => {
      if (!portraitSlot) return;
      const slotRect = portraitSlot.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      if (
        canvasRect.width < 1 ||
        canvasRect.height < 1 ||
        slotRect.width < 1 ||
        slotRect.height < 1
      ) {
        return;
      }
      const cx = slotRect.left + slotRect.width * 0.5;
      const cy = slotRect.top + slotRect.height * 0.5;
      centerOffset.x = ((cx - canvasRect.left) / canvasRect.width) * 2 - 1;
      centerOffset.y = -(((cy - canvasRect.top) / canvasRect.height) * 2 - 1);

      const slotFracH = slotRect.height / canvasRect.height;
      const slotFracW = slotRect.width / canvasRect.width;
      const aspect = canvasRect.width / canvasRect.height;
      const maxScaleByH = slotFracH / 0.84;
      const maxScaleByW = (slotFracW * aspect) / 0.82;
      const fillBoost = canvasRect.width < 1024 ? 1.06 : 0.96;
      portraitScale = Math.min(maxScaleByH, maxScaleByW) * fillBoost;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (linkCanvas) {
        linkCanvas.width = canvas.width;
        linkCanvas.height = canvas.height;
      }
      updatePortraitLayout();
    };

    const updateScroll = () => {
      if (reduced) {
        targetProgress = 0.62;
        return;
      }
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      targetProgress = Math.min(1, Math.max(0, raw));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointer.ty = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
      pointer.ton = 1;
    };
    const onLeave = () => {
      pointer.ton = 0;
    };

    const mount = (image: HTMLImageElement) => {
      if (cancelled) return;
      const pdata = buildPortraitData(image, particleCount, sampleWidth);
      count = pdata.count;

      const bind = (name: string, arr: Float32Array, size: number) => {
        const loc = gl.getAttribLocation(program, name);
        if (loc < 0) return;
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      };

      bind("aTarget", pdata.target, 3);
      bind("aScatter", pdata.scatter, 3);
      bind("aExit", pdata.exit, 3);
      bind("aSeed", pdata.seed, 3);
      bind("aShade", pdata.shade, 1);
      bind("aDepth", pdata.depth, 1);

      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);

      resize();
      updateScroll();
      requestAnimationFrame(updatePortraitLayout);

      const start = performance.now();
      const drawFrame = (now: number) => {
        if (cancelled) return;
        const t = (now - start) / 1000;
        smoothedProgress += (targetProgress - smoothedProgress) * (reduced ? 1 : 0.1);
        pointer.x += (pointer.tx - pointer.x) * 0.08;
        pointer.y += (pointer.ty - pointer.y) * 0.08;
        pointer.on += (pointer.ton - pointer.on) * 0.08;

        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uProgress, smoothedProgress);
        gl.uniform1f(uTime, t);
        gl.uniform1f(uDpr, dpr);
        gl.uniform1f(uAspect, width / Math.max(1, height));
        gl.uniform2f(uPointer, pointer.x, pointer.y);
        gl.uniform1f(uPointerOn, pointer.on);
        gl.uniform1f(uScale, portraitScale);
        gl.uniform2f(uCenterOffset, centerOffset.x, centerOffset.y);
        gl.drawArrays(gl.POINTS, 0, count);

        // Draw faint agent constellation lines when floating/dispersing
        if (linkCtx && linkCanvas) {
          linkCtx.clearRect(0, 0, linkCanvas.width, linkCanvas.height);
          const lineFade =
            smoothedProgress < 0.35
              ? 1 - Math.max(0, (smoothedProgress - 0.1) / 0.25)
              : Math.max(0, (smoothedProgress - 0.85) / 0.15) * 0.7;

          if (lineFade > 0.02) {
            const cw = linkCanvas.width;
            const ch = linkCanvas.height;
            for (const n of nodes) {
              n.x += n.vx;
              n.y += n.vy;
              if (n.x < 0 || n.x > 1) n.vx *= -1;
              if (n.y < 0 || n.y > 1) n.vy *= -1;
            }
            const maxDist = Math.min(cw, ch) * 0.2;
            linkCtx.lineWidth = Math.max(0.6, dpr * 0.65);
            for (let i = 0; i < nodes.length; i++) {
              const ax = nodes[i].x * cw;
              const ay = nodes[i].y * ch;
              for (let j = i + 1; j < nodes.length; j++) {
                const bx = nodes[j].x * cw;
                const by = nodes[j].y * ch;
                const d = Math.hypot(bx - ax, by - ay);
                if (d < maxDist) {
                  const alpha = (1 - d / maxDist) * 0.14 * lineFade;
                  linkCtx.strokeStyle = `rgba(20, 20, 22, ${alpha.toFixed(3)})`;
                  linkCtx.beginPath();
                  linkCtx.moveTo(ax, ay);
                  linkCtx.lineTo(bx, by);
                  linkCtx.stroke();
                }
              }
            }
          }
        }

        const nextPhase =
          smoothedProgress < 0.18
            ? "intro"
            : smoothedProgress < 0.5
              ? "forming"
              : smoothedProgress < 0.86
                ? "lock"
                : "exit";
        if (nextPhase !== lastPhase) {
          lastPhase = nextPhase;
          setPhase(nextPhase);
        }
        const nextPct = Math.round(smoothedProgress * 100);
        if (nextPct !== lastPct) {
          lastPct = nextPct;
          setProgressPct(nextPct);
        }

        if (!reduced) raf = requestAnimationFrame(drawFrame);
      };

      raf = requestAnimationFrame(drawFrame);
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => mount(img);
    img.src = "/projects/abhiral1.jpeg";

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const resizeObserver =
      typeof ResizeObserver !== "undefined" && portraitSlot
        ? new ResizeObserver(() => updatePortraitLayout())
        : null;
    if (resizeObserver && portraitSlot) {
      resizeObserver.observe(portraitSlot);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      resizeObserver?.disconnect();
    };
  }, [reduced]);

  const statusText =
    phase === "intro"
      ? "Scroll to assemble"
      : phase === "forming"
        ? "Assembling portrait"
        : phase === "lock"
          ? "Portrait locked — move cursor"
          : "Entering portfolio";

  return (
    <section
      id="about"
      ref={runwayRef}
      className={`relative z-10 w-full bg-transparent border-t border-[#e8e6e0] scroll-mt-0 ${
        reduced ? "min-h-screen" : "h-[280vh]"
      }`}
    >
      <div className="sticky top-0 h-[100svh] min-h-[640px] w-full overflow-hidden flex items-center justify-center px-5 sm:px-8 lg:px-14 pt-[76px] pb-11 sm:pt-20 sm:pb-14 lg:py-16">
        {/* Soft paper vignette backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(255,255,255,0.28) 0%, rgba(251,250,247,0.18) 58%, rgba(244,242,236,0.32) 100%)",
          }}
        />

        {/* Ambient agent connection lines */}
        <canvas
          ref={linkCanvasRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* GPU WebGL Particle Portrait (full-bleed so scatter & exit flow across the viewport) */}
        <canvas
          ref={canvasRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Subtle intro typography while particles float */}
        {!reduced && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center px-6 z-20 transition-all duration-700 ${
              phase === "intro" ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,760px)] h-[260px] sm:h-[320px] -z-10"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(251,250,247,0.82) 0%, rgba(251,250,247,0.44) 48%, transparent 78%)",
              }}
            />
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-[#5c5b57] font-medium mb-3">
              Interactive Portrait
            </p>
            <h2 className="text-[36px] sm:text-6xl md:text-7xl font-display font-medium tracking-[-0.04em] leading-[0.98] text-[#121212]">
              From scattered noise{" "}
              <span className="italic font-normal block">into intelligence.</span>
            </h2>
            <p className="mt-4 text-[13.5px] sm:text-sm text-[#4a4946] max-w-[290px] sm:max-w-none mx-auto leading-relaxed">
              Scroll slowly — thousands of particles assemble into my portrait.
            </p>
          </div>
        )}

        {/* Two-column layout: About typewriter text beside particle portrait */}
        <div className="relative z-10 max-w-[1272px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6 lg:gap-16 items-center">
          {/* --- SCROLL-SCRUBBED TYPEWRITER BIOGRAPHY --- */}
          <div className="order-2 lg:order-1 w-full space-y-2 sm:space-y-4 lg:space-y-6">
            <div className="space-y-1.5 sm:space-y-3">
              {reduced ? (
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f3f1ec] border border-[#e6e4de] text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5c5b57] font-medium">
                  <span>01 / Biography</span>
                </div>
              ) : (
                <motion.div
                  style={{ opacity: bioBadgeOpacity, y: bioBadgeY }}
                  className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f3f1ec] border border-[#e6e4de] text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5c5b57] font-medium will-change-transform"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#141414]" />
                  <span>01 / Biography</span>
                </motion.div>
              )}

              <ScrollTypewriter
                as="h2"
                segments={HEADING_SEGMENTS}
                progress={smoothProgress}
                start={0.22}
                end={0.36}
                reducedMotion={reduced}
                className="text-[24px] sm:text-4xl lg:text-[48px] font-display font-medium leading-[1.05] tracking-[-0.035em] text-[#121212]"
              />
            </div>

            <div className="space-y-2 sm:space-y-4">
              <ScrollTypewriter
                segments={introSegments}
                progress={smoothProgress}
                start={0.35}
                end={0.55}
                reducedMotion={reduced}
                className="text-[#5c5b57] text-[12.5px] sm:text-[15.5px] lg:text-[17px] leading-[1.44] sm:leading-relaxed"
              />

              <ScrollTypewriter
                segments={LEADERSHIP_SEGMENTS}
                progress={smoothProgress}
                start={0.54}
                end={0.72}
                reducedMotion={reduced}
                className="text-[#5c5b57] text-[12.5px] sm:text-[15.5px] lg:text-[17px] leading-[1.44] sm:leading-relaxed"
              />
            </div>

            <div className="pt-0.5 sm:pt-1">
              <AboutMetricsGrid scrollProgress={reduced ? undefined : smoothProgress} />
            </div>
          </div>

          {/* --- PARTICLE PORTRAIT SLOT (aligned by WebGL canvas) --- */}
          <div className="order-1 lg:order-2 w-full flex items-center justify-center pointer-events-none">
            <div
              ref={portraitSlotRef}
              className="relative w-full max-w-[260px] sm:max-w-[400px] lg:max-w-[540px] h-[190px] sm:h-[290px] lg:h-[min(580px,70vh)]"
            >
              <div
                className={`absolute -bottom-3 sm:-bottom-5 inset-x-0 text-center transition-all duration-700 ${
                  phase === "lock" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
              >
                <span className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.16em] text-[#787773] font-medium">
                  {particleLabel} WebGL ink particles
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline scroll progress HUD along bottom */}
        {!reduced && (
          <div className="pointer-events-none absolute inset-x-5 sm:inset-x-6 md:inset-x-14 bottom-4 sm:bottom-5 max-w-[1272px] mx-auto flex items-center gap-3 sm:gap-4 z-20">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#787773] font-medium whitespace-nowrap">
              {statusText}
            </span>
            <div className="relative h-[1px] flex-1 bg-[#d9d6cf]">
              <div
                className="absolute inset-y-0 left-0 bg-[#141414] transition-[width] duration-75"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-[11px] text-[#8b8a87] tabular-nums w-9 text-right">
              {progressPct}%
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
