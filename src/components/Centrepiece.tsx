"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * Layered core: a faceted metal centre wrapped in three rings (interface, API, models).
 * Each home-page section has one pose; scrolling blends between neighbouring poses.
 * x is a fraction of the viewport width, spread is how far the layers separate.
 */
const POSES = [
  { x: 0.24, y: 0, scale: 1, spread: 0 }, // hero: assembled, on the right
  { x: 0.44, y: 0.3, scale: 0.45, spread: 0.3 }, // featured work: small, above the cards
  { x: -0.6, y: 0, scale: 0.65, spread: 1 }, // about: opens up at the left edge
  { x: 0.42, y: 0.22, scale: 0.55, spread: 0.6 }, // directory: steps aside
  { x: 0.4, y: 0.05, scale: 0.7, spread: 0 }, // call to action: reassembles beside the headline
];

const RINGS = [
  { radius: 1.45, tilt: [1.25, 0.2, 0], color: "#d9dce1", speed: 0.18 },
  { radius: 1.75, tilt: [0.5, -0.7, 0.4], color: "#00e5ff", speed: -0.12 },
  { radius: 2.05, tilt: [-0.35, 0.6, -0.5], color: "#7d828c", speed: 0.08 },
] as const;

/** Fractional section index for the current scroll position. */
function sectionProgress(sections: HTMLElement[]) {
  const mid = window.scrollY + window.innerHeight / 2;
  const centres = sections.map((s) => s.offsetTop + s.offsetHeight / 2);
  if (mid <= centres[0]) return 0;
  for (let i = 1; i < centres.length; i++) {
    if (mid <= centres[i]) return i - 1 + (mid - centres[i - 1]) / (centres[i] - centres[i - 1]);
  }
  return centres.length - 1;
}

function Core({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const rings = useRef<(THREE.Group | null)[]>([]);
  const sections = useRef<HTMLElement[]>([]);
  const spread = useRef(0);
  const viewport = useThree((s) => s.viewport);

  useEffect(() => {
    sections.current = Array.from(document.querySelectorAll<HTMLElement>("[data-pose]"));
  }, []);

  useFrame((state, delta) => {
    if (!group.current || !core.current) return;
    const p = still || !sections.current.length ? 0 : sectionProgress(sections.current);
    const i = Math.min(Math.floor(p), POSES.length - 2);
    const t = THREE.MathUtils.smoothstep(p - i, 0, 1);
    const mix = (k: keyof (typeof POSES)[number]) => THREE.MathUtils.lerp(POSES[i][k], POSES[i + 1][k], t);

    const narrow = state.size.width < 1024;
    const ease = still ? 1 : 1 - Math.exp(-4 * delta);
    const g = group.current;
    g.position.x += ((narrow ? 0 : mix("x") * viewport.width) - g.position.x) * ease;
    g.position.y += (mix("y") * viewport.height - g.position.y) * ease;
    const scale = mix("scale") * Math.min(1, viewport.width / 6.5 + 0.25);
    g.scale.setScalar(g.scale.x + (scale - g.scale.x) * ease);
    spread.current += (mix("spread") - spread.current) * ease;

    if (still) return;
    g.rotation.y += (state.pointer.x * 0.25 - g.rotation.y) * ease;
    g.rotation.x += (-state.pointer.y * 0.18 - g.rotation.x) * ease;
    core.current.rotation.y += delta * 0.15;
    core.current.rotation.x += delta * 0.05;
    rings.current.forEach((ring, n) => {
      if (!ring) return;
      ring.rotation.z += delta * RINGS[n].speed;
      ring.position.z = (n - 1) * spread.current * 0.9;
      ring.scale.setScalar(1 + spread.current * n * 0.08);
    });
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#9aa0ac" metalness={0.9} roughness={0.28} flatShading />
      </mesh>
      {RINGS.map((r, n) => (
        <group key={r.radius} rotation={[...r.tilt]}>
          <group ref={(el) => void (rings.current[n] = el)}>
            <mesh>
              <torusGeometry args={[r.radius, 0.012, 12, 160]} />
              <meshStandardMaterial color={r.color} metalness={1} roughness={0.25} />
            </mesh>
            <mesh position={[r.radius, 0, 0]}>
              <sphereGeometry args={[0.055, 24, 24]} />
              <meshStandardMaterial color={r.color} emissive={r.color} emissiveIntensity={0.6} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

export default function Centrepiece() {
  const [still, setStill] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (still === null) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-30 lg:opacity-100">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <ambientLight intensity={0.35} />
        <Core still={still} />
        {/* Local studio lighting, so no HDR file is downloaded */}
        <Environment resolution={256}>
          <Lightformer intensity={3} position={[0, 4, 2]} scale={[8, 2, 1]} />
          <Lightformer intensity={1.2} position={[1, 1, 6]} scale={[3, 3, 1]} />
          <Lightformer intensity={0.6} position={[-2, -4, 3]} scale={[8, 3, 1]} />
          <Lightformer intensity={2} color="#00e5ff" position={[-5, 0, 1]} scale={[2, 6, 1]} />
          <Lightformer intensity={1.5} color="#ffe2bd" position={[5, -1, 2]} scale={[2, 5, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}
