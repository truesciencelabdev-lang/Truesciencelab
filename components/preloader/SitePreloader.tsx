"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const BRAND_LETTERS = "True Science Lab".split("");
// Letters stagger-reveal within the ~1.15s window before the curtain exits (below).
// Spread the reveal across the whole word regardless of its length, instead of a
// fixed per-letter delay that only fit the old 8-letter wordmark.
const LETTER_DELAY = BRAND_LETTERS.length > 1 ? 0.6 / (BRAND_LETTERS.length - 1) : 0;

export default function SitePreloader() {
  const [phase, setPhase] = useState<"fill" | "exit" | "done">("fill");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    try {
      const forcePlay =
        typeof window !== "undefined" && window.location.search.includes("preloader");

      // Instant hero load on refresh (matches reference: no blocking curtain unless ?preloader is requested)
      if (!forcePlay) {
        setPhase("done");
        return;
      }
    } catch {
      setPhase("done");
      return;
    }

    document.body.style.overflow = "hidden";

    // Phase 1: Left-to-right letter ink fill (~1.1s), then slide curtain upward
    const tExit = setTimeout(() => {
      setPhase("exit");
    }, 1150);

    // Phase 2: Unmount once upward curtain slide completes
    const tDone = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
      try {
        window.sessionStorage?.setItem("amino_preloader_seen", "true");
      } catch {}
    }, 2050);

    return () => {
      clearTimeout(tExit);
      clearTimeout(tDone);
      document.body.style.overflow = "";
    };
  }, []);

  const handleSkip = () => {
    setPhase("done");
    document.body.style.overflow = "";
    try {
      window.sessionStorage?.setItem("amino_preloader_seen", "true");
    } catch {}
  };

  if (!mounted || phase === "done") return null;

  return (
    <motion.div
      id="site-preloader"
      onClick={handleSkip}
      initial={{ y: "0%" }}
      animate={{ y: phase === "exit" ? "-100%" : "0%" }}
      transition={{
        duration: 0.85,
        ease: [0.76, 0, 0.24, 1],
      }}
      style={{ backgroundColor: "#F5F3EE" }}
      className={`fixed inset-0 h-[100dvh] w-screen z-[99999] flex items-center justify-center select-none touch-none ${
        phase === "exit" ? "pointer-events-none" : "pointer-events-auto cursor-pointer"
      }`}
      aria-label="True Science Lab Loading"
    >
      {/* Centered Minimal Wordmark with Left-to-Right Ink Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{
          opacity: phase === "exit" ? 0 : 1,
          y: phase === "exit" ? -12 : 0,
        }}
        transition={{
          duration: phase === "exit" ? 0.35 : 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex items-center font-sans text-2xl sm:text-3xl md:text-[34px] font-medium tracking-[-0.02em]"
      >
        {BRAND_LETTERS.map((char, idx) => (
          <motion.span
            key={idx}
            initial={{ color: "#C2BDB4" }}
            animate={{ color: "#0B0F0E" }}
            transition={{
              duration: 0.28,
              delay: 0.12 + idx * LETTER_DELAY,
              ease: "easeOut",
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
