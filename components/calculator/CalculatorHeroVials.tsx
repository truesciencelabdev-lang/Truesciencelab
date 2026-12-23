"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const TrlVial3D = dynamic(() => import("@/components/three/TrlVial3D"), { ssr: false });

// Page scroll distance for one full progress step (about two thirds of a turn).
const SCROLL_STEP_PX = 320;

function VialShadow({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute h-5 rounded-[50%] bg-black/45 blur-lg ${className}`}
    />
  );
}

export default function CalculatorHeroVials() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => setProgress(window.scrollY / SCROLL_STEP_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      role="img"
      aria-label="Two TSL Research vials, BPC-157 10 mg and TB-500 10 mg"
      className="relative mx-auto h-[310px] w-full max-w-[500px] sm:h-[390px] lg:mr-0"
    >
      {/* Larger vial: upper left, leaning right */}
      <div className="absolute left-0 top-0 h-[66%] w-[46%]">
        <VialShadow className="bottom-[1%] left-[30%] w-[50%]" />
        <TrlVial3D
          compoundName="BPC-157"
          dosage="10 mg"
          labelVariant="bpc157"
          baseTiltZ={-0.42}
          scrollProgress={progress}
          spinOnOwnAxis
          className="relative h-full w-full"
        />
      </div>

      {/* Smaller vial: lower right, almost upright */}
      <div className="absolute bottom-[2%] right-0 h-[50%] w-[30%]">
        <VialShadow className="bottom-[3%] left-[-6%] w-[75%]" />
        <TrlVial3D
          compoundName="TB-500"
          dosage="10 mg"
          labelVariant="tb500"
          baseTiltZ={-0.06}
          scrollProgress={-progress}
          spinOnOwnAxis
          className="relative h-full w-full"
        />
      </div>
    </div>
  );
}
