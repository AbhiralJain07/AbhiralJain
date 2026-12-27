"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

const ICO_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

// Unique edges of a unit icosahedron
const ICO_EDGES: [number, number][] = (() => {
  const edges: [number, number][] = [];
  for (let i = 0; i < ICO_VERTS.length; i++) {
    for (let j = i + 1; j < ICO_VERTS.length; j++) {
      const d = Math.hypot(
        ICO_VERTS[i].x - ICO_VERTS[j].x,
        ICO_VERTS[i].y - ICO_VERTS[j].y,
        ICO_VERTS[i].z - ICO_VERTS[j].z
      );
      if (d < 1.1) edges.push([i, j]);
    }
  }
  return edges;
})();

const ORBIT_LABELS = ["AI/ML", "Next.js", "Python", "Node.js", "Postgres", "Docker"];

function rotVec(v: Vec3, ax: number, ay: number): Vec3 {
  const cy = Math.cos(ay);
  const sy = Math.sin(ay);
  const x1 = v.x * cy + v.z * sy;
  const z1 = -v.x * sy + v.z * cy;
  const cx = Math.cos(ax);
  const sx = Math.sin(ax);
  const y2 = v.y * cx - z1 * sx;
  const z2 = v.y * sx + z1 * cx;
  return { x: x1, y: y2, z: z2 };
}

/**
 * Interactive HiDPI 2D-canvas 3D geodesic polyhedron + orbital gyroscope rings
 * with orbiting tech labels. Zero extra WebGL context required.
 */
export function TechOrbit3D({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    let raf = 0;
    let angleY = 0.4;
    let angleX = 0.25;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let w = 1;
    let h = 1;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth || 260;
      h = canvas.clientHeight || 260;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetY = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.9;
      targetX = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.7;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      tiltX: number,
      tiltY: number,
      stroke: string,
      width: number,
      dash: number[] = []
    ) => {
      const segs = 72;
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash(dash);
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const p = rotVec(
          { x: Math.cos(a) * radius, y: 0, z: Math.sin(a) * radius },
          tiltX,
          tiltY
        );
        const persp = 4.2 / (4.2 - p.z * 0.9);
        const sx = cx + p.x * persp;
        const sy = cy + p.y * persp;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * 0.255;

      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      if (!reduced) {
        angleY += 0.0055;
        angleX = 0.28 + Math.sin(angleY * 0.6) * 0.12;
      }

      const rx = angleX + curX;
      const ry = angleY + curY;

      // Soft radial ambient base halo
      const grad = ctx.createRadialGradient(cx, cy, scale * 0.2, cx, cy, scale * 1.9);
      grad.addColorStop(0, "rgba(255,255,255,0.85)");
      grad.addColorStop(0.6, "rgba(243,241,236,0.35)");
      grad.addColorStop(1, "rgba(251,250,247,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // 3 nested gyroscope rings
      drawRing(cx, cy, scale * 1.56, rx + 1.15, ry * 0.6, "rgba(20,20,22,0.16)", 1, [3, 5]);
      drawRing(cx, cy, scale * 1.38, rx + 0.52, -ry * 0.9, "rgba(20,20,22,0.22)", 1.05);
      drawRing(cx, cy, scale * 1.72, -rx + 0.85, ry * 0.4, "rgba(120,119,115,0.15)", 0.9);

      // Project icosahedron vertices
      const projected = ICO_VERTS.map((v) => {
        const rv = rotVec({ x: v.x * scale, y: v.y * scale, z: v.z * scale }, rx, ry);
        const persp = 4.2 / (4.2 - rv.z / Math.max(1, scale) * 0.85);
        return { x: cx + rv.x * persp, y: cy + rv.y * persp, z: rv.z / scale, persp };
      });

      // Draw core polyhedron edges depth-shaded
      for (const [i, j] of ICO_EDGES) {
        const a = projected[i];
        const b = projected[j];
        const depth = (a.z + b.z) * 0.5;
        const alpha = 0.14 + (depth + 1) * 0.28;
        ctx.strokeStyle = `rgba(20,20,22,${Math.min(0.68, Math.max(0.1, alpha)).toFixed(3)})`;
        ctx.lineWidth = depth > 0.1 ? 1.25 : 0.75;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw glowing ink inner core
      const coreGrad = ctx.createRadialGradient(cx - scale * 0.12, cy - scale * 0.12, 2, cx, cy, scale * 0.46);
      coreGrad.addColorStop(0, "rgba(54,54,56,0.92)");
      coreGrad.addColorStop(1, "rgba(18,18,20,0.96)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 0.36, 0, Math.PI * 2);
      ctx.fill();

      // Subtle core highlight rim
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 0.34, -2.4, -0.5);
      ctx.stroke();

      // Draw vertex nodes
      for (const p of projected) {
        const r = Math.max(1.8, (2.2 + (p.z + 1) * 1.15) * p.persp);
        const alpha = 0.28 + (p.z + 1) * 0.35;
        ctx.fillStyle = `rgba(20,20,22,${Math.min(0.95, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbiting tech label chips
      ORBIT_LABELS.forEach((label, idx) => {
        const theta = (idx / ORBIT_LABELS.length) * Math.PI * 2 + angleY * 0.85;
        const p = rotVec(
          { x: Math.cos(theta) * scale * 1.66, y: Math.sin(theta * 2) * scale * 0.2, z: Math.sin(theta) * scale * 1.66 },
          rx + 0.38,
          ry * 0.2
        );
        const persp = 4.2 / (4.2 - p.z / Math.max(1, scale) * 0.8);
        const sx = cx + p.x * persp;
        const sy = cy + p.y * persp;
        const front = p.z / scale;
        const opacity = Math.min(1, Math.max(0.28, 0.55 + front * 0.38));

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.font = `500 ${Math.round(10.5 * Math.min(1.12, Math.max(0.86, persp)))}px "Orbit Inter", Inter, system-ui, sans-serif`;
        const tw = ctx.measureText(label).width;
        const px = 8;
        const bh = 20;
        const bw = tw + px * 2;

        ctx.fillStyle = front > 0.15 ? "#141414" : "#fdfdfc";
        ctx.strokeStyle = front > 0.15 ? "#141414" : "#dedbd4";
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(sx - bw / 2, sy - bh / 2, bw, bh, 10);
        } else {
          ctx.rect(sx - bw / 2, sy - bh / 2, bw, bh);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = front > 0.15 ? "#fbfaf7" : "#3a3936";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, sx, sy + 0.5);
        ctx.restore();
      });

      if (!reduced) raf = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className={cn("relative flex items-center justify-center select-none", className)}>
      <canvas
        ref={canvasRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D tech architecture polyhedron"
      />
    </div>
  );
}

/**
 * Pure CSS 3D concentric gyroscope rings & perspective grid placed behind
 * compact CardsRotateSlider decks to add architectural depth with zero clutter.
 */
export function EditorialRings3D({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center",
        className
      )}
    >
      {/* Subtle receding perspective dot field */}
      <div
        className="absolute inset-x-[-20%] bottom-[-18%] h-[65%] opacity-35"
        style={{
          backgroundImage: "radial-gradient(rgba(20,20,22,0.22) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          transform: "perspective(720px) rotateX(68deg)",
          transformOrigin: "50% 100%",
          maskImage: "radial-gradient(ellipse 68% 80% at 50% 70%, black 15%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 68% 80% at 50% 70%, black 15%, transparent 75%)",
        }}
      />

      {/* Concentric 3D tilted orbital rings */}
      <div
        className="relative h-[520px] w-[520px] sm:h-[640px] sm:w-[640px]"
        style={{ transformStyle: "preserve-3d", perspective: "1100px" }}
      >
        <div
          className="absolute inset-0 rounded-full border border-[#141414]/10"
          style={{
            transform: "rotateX(70deg) rotateZ(-8deg)",
            animation: "editorial-spin 36s linear infinite",
          }}
        />
        <div
          className="absolute inset-12 rounded-full border border-dashed border-[#141414]/12"
          style={{
            transform: "rotateX(62deg) rotateY(18deg)",
            animation: "editorial-spin-rev 48s linear infinite",
          }}
        />
        <div
          className="absolute inset-24 rounded-full border border-[#141414]/8"
          style={{
            transform: "rotateX(74deg) rotateY(-14deg)",
          }}
        />
      </div>
    </div>
  );
}

/**
 * Tactile mouse-reactive 3D perspective card wrapper with subtle paper sheen.
 */
export function Tilt3DCard({
  children,
  className,
  maxTilt = 7,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
  });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const ry = (px - 0.5) * maxTilt * 2;
    const rx = -(py - 0.5) * maxTilt * 2;
    setStyle({
      transform: `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`,
      transition: "transform 120ms ease-out",
    });
    setGlare({ x: px * 100, y: py * 100, opacity: 0.45 });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
      transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
    });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("relative will-change-transform", className)}
      style={{ transformStyle: "preserve-3d", ...style }}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 60%)`,
        }}
      />
    </div>
  );
}
