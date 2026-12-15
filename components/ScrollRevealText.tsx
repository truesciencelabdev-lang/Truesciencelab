"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

type RevealTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface ScrollRevealTextProps {
  /** One string per line. Each line is rendered as its own block so headings
   * keep their natural line breaks while words still cascade in reading order. */
  lines: string[] | string;
  as?: RevealTag;
  className?: string;
  /** Color each word starts at before it resolves into view. */
  fromColor?: string;
  /** Color each word settles into once revealed. */
  toColor?: string;
  /** Seconds between each word's reveal start. */
  stagger?: number;
  /** How far into the viewport the block must sit before the reveal starts (0–1). */
  amount?: number;
  /** Replay every time the block re-enters the viewport. */
  once?: boolean;
  /** Pixels each word travels upward while resolving in. */
  riseDistance?: number;
  /** Blur (px) each word starts at. */
  blurAmount?: number;
}

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

/**
 * Reproduces the scroll-triggered word reveal seen on the reference site:
 * each word starts near-invisible (low opacity + soft blur, matching the
 * surrounding background) and resolves to full color/opacity in reading
 * order as the block scrolls into view.
 */
export default function ScrollRevealText({
  lines,
  as = "h2",
  className = "",
  fromColor = "rgba(255, 255, 255, 0.18)",
  toColor = "#FFFFFF",
  stagger = 0.09,
  amount = 0.3,
  once = true,
  riseDistance = 18,
  blurAmount = 9,
}: ScrollRevealTextProps) {
  const lineArr = Array.isArray(lines) ? lines : [lines];
  const MotionTag = MOTION_TAGS[as];

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger },
    },
  };

  const word: Variants = {
    hidden: { opacity: 0, y: riseDistance, color: fromColor, filter: `blur(${blurAmount}px)` },
    show: {
      opacity: 1,
      y: 0,
      color: toColor,
      filter: "blur(0px)",
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount, margin: "0px 0px -15% 0px" }}
      variants={container}
    >
      {lineArr.map((line, li) => (
        <span className="block" key={li}>
          {line.split(" ").map((w, wi) => (
            <motion.span
              key={`${li}-${wi}`}
              variants={word}
              className="inline-block will-change-[opacity,filter,transform]"
            >
              {w}
              {wi < line.split(" ").length - 1 ? " " : ""}
            </motion.span>
          ))}
        </span>
      ))}
    </MotionTag>
  );
}
