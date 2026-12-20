"use client";

import React from "react";
import type { MotionValue } from "framer-motion";

export interface VialLandingFraction {
  xFrac: number;
  yFrac: number;
  endXFrac: number;
  endYFrac: number;
}

interface VialBox3DShowcaseProps {
  progress: MotionValue<number>;
  onVialTargetsReady?: (targets: {
    v1: VialLandingFraction;
    v2: VialLandingFraction;
  }) => void;
}

/**
 * Interactive layout container for the 3D presentation box.
 * The actual 3D box, sliding lid, and both 3D vials are rendered inside the single
 * unified WebGL scene in VialJourney3D.tsx so they share the exact same camera,
 * depth buffer, lighting, and compartment transforms.
 */
export default function VialBox3DShowcase({}: VialBox3DShowcaseProps) {
  return (
    <div
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] select-none"
      aria-label="True Science Lab Dual-Vial Presentation Box"
    />
  );
}
