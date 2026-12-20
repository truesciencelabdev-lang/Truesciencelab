"use client";

import React from "react";
import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";

interface TSLBoxScrollShowcaseProps {
  progress: MotionValue<number>;
}

/**
 * Straight-on, layered DOM composite dual-vial box driven by scroll progress.
 * Built with dedicated foreground rim occlusion, baked inner tray shadows,
 * staggered parallel vial seating, and a hinged clamshell flip-lid.
 * Zero WebGL overhead, zero diagonal angle drift, zero clipping.
 */
export default function TSLBoxScrollShowcase({ progress }: TSLBoxScrollShowcaseProps) {
  // Stage 1: Vial 1 (BPC-157) drops straight down into left molded slot (0.04 -> 0.34)
  const v1Y = useTransform(progress, [0.04, 0.34], [-115, 0]);
  const v1Scale = useTransform(progress, [0.04, 0.34], [1.06, 1]);
  const v1Opacity = useTransform(progress, [0.0, 0.08], [0.92, 1]);
  const v1ShadowOpacity = useTransform(progress, [0.04, 0.34], [0.15, 0.85]);

  // Stage 2: Vial 2 (GLOW) drops straight down into right molded slot (0.14 -> 0.44)
  const v2Y = useTransform(progress, [0.14, 0.44], [-125, 0]);
  const v2Scale = useTransform(progress, [0.14, 0.44], [1.06, 1]);
  const v2Opacity = useTransform(progress, [0.08, 0.16], [0.85, 1]);
  const v2ShadowOpacity = useTransform(progress, [0.14, 0.44], [0.15, 0.85]);

  // Stage 3: Hinged clamshell lid rotates smoothly forward & down to seal (0.52 -> 0.90)
  // 0° = upright open behind the tray; -180° = folded flat over the tray showing exterior lid.
  const lidRotateX = useTransform(progress, [0.52, 0.90], [0, -180]);
  const lidZIndex = useTransform(progress, (v) => (v >= 0.62 ? 30 : 5));
  const sealedShadowOpacity = useTransform(progress, [0.78, 0.96], [0.22, 0.36]);
  const boxScale = useTransform(progress, [0.52, 0.90], [1, 0.97]);

  return (
    <div
      className="relative w-full max-w-[540px] mx-auto select-none py-6"
      style={{ perspective: "1300px" }}
      aria-label="Interactive True Science Lab Dual-Vial Research Box"
    >
      <motion.div
        style={{ scale: boxScale, transformStyle: "preserve-3d" }}
        className="relative w-full flex flex-col items-center"
      >
        {/* ================================================================= */}
        {/* LAYER 1: HINGED CLAMSHELL LID (attached along the back/top edge)  */}
        {/* ================================================================= */}
        <motion.div
          style={{
            rotateX: lidRotateX,
            zIndex: lidZIndex,
            transformOrigin: "center bottom",
            transformStyle: "preserve-3d",
          }}
          className="relative w-[92%] sm:w-[88%] aspect-[16/8.6] will-change-transform"
        >
          {/* INSIDE LID FACE (visible when box is open) */}
          <div
            className="absolute inset-0 rounded-t-[16px] overflow-hidden border border-white/[0.08] shadow-[inset_0_18px_40px_rgba(0,0,0,0.42)] flex flex-col items-center justify-center"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              background:
                "radial-gradient(circle at 50% 42%, #19443B 0%, #0E2B25 58%, #071915 100%)",
            }}
          >
            {/* Subtle cardstock grain */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)",
              }}
            />

            {/* Subtle top bevel highlight */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/15" />

            {/* Debossed inner silhouette & welcome mark */}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#2EE6B8]/45 bg-[#061512]/50 shadow-[inset_0_4px_14px_rgba(0,0,0,0.6),0_0_24px_rgba(46,230,184,0.12)] flex flex-col items-center justify-center">
                <span className="font-sans text-lg sm:text-xl font-extrabold tracking-[0.04em] text-white/85 leading-none">
                  TSL
                </span>
                <span className="font-sans text-[6px] sm:text-[6.5px] font-semibold tracking-[0.22em] text-[#2EE6B8]/80 mt-0.5">
                  RESEARCH
                </span>
              </div>
              <span className="font-ui text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4F2EB]/60">
                Analytical Grade · Lot Verified
              </span>
            </div>

            {/* Hinge crease shadow at bottom edge */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-black/55 to-transparent" />
          </div>

          {/* OUTSIDE LID FACE (flips forward to seal the box shut) */}
          <div
            className="absolute inset-0 rounded-[14px] overflow-hidden border border-[#2EE6B8]/18 shadow-[0_24px_48px_-14px_rgba(4,16,14,0.65),inset_0_1px_0_rgba(255,255,255,0.18)] flex flex-col items-center justify-center"
            style={{
              transform: "rotateX(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              background:
                "radial-gradient(circle at 38% 32%, #1E4E44 0%, #0F2F28 56%, #071915 100%)",
            }}
          >
            {/* Subtle tactile grain */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.1]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 3px)",
              }}
            />

            {/* Primary glowing teal circle emblem */}
            <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full border-[3px] border-[#2EE6B8] shadow-[0_0_28px_rgba(46,230,184,0.35),inset_0_0_16px_rgba(46,230,184,0.12)] flex flex-col items-center justify-center">
              <span className="font-sans text-2xl sm:text-3xl font-extrabold tracking-[0.04em] text-[#F4FBF9] leading-none">
                TSL
              </span>
              <span className="font-sans text-[7.5px] sm:text-[8.5px] font-semibold tracking-[0.26em] text-[#D4F2EB] mt-1">
                RESEARCH
              </span>
            </div>

            {/* Bottom-right pack spec */}
            <div className="pointer-events-none absolute bottom-4 right-5 text-right">
              <div className="font-sans text-xs sm:text-[13px] font-semibold text-[#F4FBF9]/90 leading-tight">
                2 × 10 mg
              </div>
              <div className="font-sans text-[10px] font-medium text-[#D4F2EB]/65">
                Lyophilized Vials
              </div>
            </div>

            {/* Front edge thickness highlight */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </motion.div>

        {/* ================================================================= */}
        {/* LAYER 2: OPEN BOX BODY, MOLDED TRAY & STAGGERED VIALS             */}
        {/* ================================================================= */}
        <div
          className="relative z-10 w-[92%] sm:w-[88%] aspect-[16/8.6] -mt-[1px]"
          style={{
            transform: "perspective(1100px) rotateX(10deg)",
            transformOrigin: "center top",
          }}
        >
          {/* Soft grounded table shadow underneath */}
          <motion.div
            style={{ opacity: sealedShadowOpacity }}
            className="pointer-events-none absolute -inset-x-5 -bottom-6 h-12 rounded-full bg-[#04120F] blur-2xl"
          />

          {/* Outer box base casing */}
          <div
            className="relative w-full h-full rounded-b-[14px] overflow-hidden border-x border-b border-black/40 shadow-[0_26px_46px_-22px_rgba(4,16,14,0.65)]"
            style={{
              background:
                "linear-gradient(180deg, #061512 0%, #0D2923 18%, #0F3029 88%, #081C18 100%)",
            }}
          >
            {/* Inner recessed charcoal tray */}
            <div className="absolute inset-x-[3.5%] top-[7%] bottom-[13%] rounded-[8px] overflow-hidden border border-white/[0.06] shadow-[inset_0_14px_26px_rgba(0,0,0,0.75)]">
              {/* Subtle ribbed tray lining */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, #0D1413 0%, #16211F 50%, #0B1210 100%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.22]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 8px)",
                }}
              />

              {/* Dual Molded Vial Wells (Straight, Symmetrical, Parallel) */}
              <div className="relative z-10 w-full h-full grid grid-cols-2 gap-4 sm:gap-7 px-6 sm:px-12 py-3 sm:py-4 items-center justify-items-center">
                {/* LEFT SLOT: BPC-157 10 mg */}
                <div className="relative w-full max-w-[118px] h-full rounded-[12px] bg-[#060B0A] border border-white/[0.06] shadow-[inset_0_10px_22px_rgba(0,0,0,0.92),0_1px_0_rgba(255,255,255,0.05)] flex items-center justify-center overflow-visible">
                  {/* Baked slot shadow */}
                  <motion.div
                    style={{ opacity: v1ShadowOpacity }}
                    className="pointer-events-none absolute inset-x-3 inset-y-4 rounded-[10px] bg-black/80 blur-md"
                  />
                  {/* Vial 1 drops straight in */}
                  <motion.div
                    style={{ y: v1Y, scale: v1Scale, opacity: v1Opacity }}
                    className="relative z-10 h-[96%] aspect-[377/855] will-change-transform"
                  >
                    <Image
                      src="/assets/brand/tsl-bpc157-cutout.png"
                      alt="True Science Lab BPC-157 10 mg Vial"
                      fill
                      sizes="118px"
                      priority
                      className="object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.65)]"
                    />
                  </motion.div>
                </div>

                {/* RIGHT SLOT: GLOW 10 mg */}
                <div className="relative w-full max-w-[118px] h-full rounded-[12px] bg-[#060B0A] border border-white/[0.06] shadow-[inset_0_10px_22px_rgba(0,0,0,0.92),0_1px_0_rgba(255,255,255,0.05)] flex items-center justify-center overflow-visible">
                  {/* Baked slot shadow */}
                  <motion.div
                    style={{ opacity: v2ShadowOpacity }}
                    className="pointer-events-none absolute inset-x-3 inset-y-4 rounded-[10px] bg-black/80 blur-md"
                  />
                  {/* Vial 2 drops straight in (staggered slightly after Vial 1) */}
                  <motion.div
                    style={{ y: v2Y, scale: v2Scale, opacity: v2Opacity }}
                    className="relative z-10 h-[96%] aspect-[397/899] will-change-transform"
                  >
                    <Image
                      src="/assets/brand/tsl-glow-cutout.png"
                      alt="True Science Lab GLOW 10 mg Vial"
                      fill
                      sizes="118px"
                      priority
                      className="object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.65)]"
                    />
                  </motion.div>
                </div>
              </div>
            </div>

            {/* =============================================================== */}
            {/* LAYER 3: DEDICATED FOREGROUND RIM & FRONT WALL OCCLUSION        */}
            {/* (sits ABOVE vials so lower edges tuck cleanly into the box!)    */}
            {/* =============================================================== */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[13.5%] border-t border-white/[0.12] flex items-center justify-center shadow-[0_-8px_18px_rgba(0,0,0,0.45)]"
              style={{
                background:
                  "linear-gradient(180deg, #164037 0%, #0D2923 45%, #071915 100%)",
              }}
            >
              <span className="font-ui text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D4F2EB]/40">
                Research Use Only · True Science Lab
              </span>
            </div>

            {/* Side rim bevels (left & right walls) */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[3.6%] bg-gradient-to-r from-[#17433A] via-[#0F2F28] to-[#081C18] border-r border-white/[0.06]" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[3.6%] bg-gradient-to-l from-[#17433A] via-[#0F2F28] to-[#081C18] border-l border-white/[0.06]" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
