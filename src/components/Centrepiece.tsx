"use client";

import React from "react";
import { ParticleAgent, type ParticleAgentState } from "@/components/ui/particle-agent";
import { cn } from "@/lib/utils";

export interface CentrepieceProps {
  state?: ParticleAgentState;
  className?: string;
}

export default function Centrepiece({ state = "idle", className }: CentrepieceProps) {
  return (
    <ParticleAgent
      state={state}
      trackWindow
      imageSrc="/projects/abhiral1.jpeg"
      imageCropBottom={0.65}
      imageAccentRim
      className={cn("h-full w-full bg-transparent", className)}
    />
  );
}
