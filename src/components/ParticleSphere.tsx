"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 1200, color = "#00e5ff" }: { count?: number; color?: string }) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate spherical distribution of points using golden ratio
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.25 + Math.random() * 0.18;

      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    // Slow organic rotation
    pointsRef.current.rotation.y = time * 0.06;

    // Smooth tilt response
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      -mouseY * 0.35,
      0.05
    );
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      mouseX * 0.35 + time * 0.06,
      0.05
    );

    // Subtle sinusoidal wave breathing pulse
    const scale = 1 + Math.sin(time * 1.5) * 0.04;
    pointsRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group>
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={color}
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.85}
        />
      </Points>
    </group>
  );
}

export default function ParticleSphere({
  color = "#00e5ff",
  className = "w-full h-full",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Background radial gradient to give R3F canvas depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.08)_0%,transparent_65%)] pointer-events-none" />

      <Canvas
        camera={{ position: [0, 0, 3], fov: 50 }}
        dpr={[1, 1.5]} // Lower pixel ratio on mobile to protect GPU and battery
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <Particles color={color} />
      </Canvas>
    </div>
  );
}
