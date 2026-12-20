"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";

export default function AgeGate() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDenied, setIsDenied] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
    const isVerified = document.cookie.includes("age_verified=true");
    if (!isVerified) {
      setIsVisible(true);
    }
  }, []);

  // Lock scroll and pause videos globally while the gate is visible.
  useEffect(() => {
    const videos = document.querySelectorAll("video");
    if (isVisible) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      videos.forEach((v) => v.pause());
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      videos.forEach((v) => v.play().catch(() => {}));
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  const handleConfirm = () => {
    document.cookie = "age_verified=true; max-age=31536000; path=/";
    setIsVisible(false);
  };

  const handleDeny = () => {
    setIsDenied(true);
  };

  const handleGoBack = () => {
    setIsDenied(false);
  };

  if (!hasHydrated) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[999999] flex items-center justify-center p-3 sm:p-6 bg-trl-black/70 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative w-full max-w-[1000px] bg-white rounded-2xl overflow-hidden shadow-[0_25px_70px_rgba(11,15,14,0.45)] border border-trl-black/10 my-auto font-sans"
          >
            <AnimatePresence mode="wait">
              {!isDenied ? (
                <div className="grid grid-cols-1 md:grid-cols-[58%_42%] min-h-[480px]">
                  {/* Left Column: True Science Lab Verification Content */}
                  <div className="p-6 sm:p-9 lg:p-12 flex flex-col justify-between text-left bg-white">
                    <div>
                      {/* True Science Lab Brand Header */}
                      <div className="flex items-center gap-2.5 mb-7">
                        <div className="w-9 h-9 rounded-lg bg-black overflow-hidden border border-trl-black/10 shadow-sm flex items-center justify-center shrink-0">
                          <Image
                            src="/assets/brand/tsl-logo-mark.png"
                            alt="True Science Lab Logo"
                            width={40}
                            height={40}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex flex-col leading-none">
                          <span className="text-[16px] font-extrabold tracking-[0.12em] text-trl-black">
                            TRUE SCIENCE LAB
                          </span>
                          <span className="text-[8.5px] font-semibold tracking-[0.24em] text-trl-tealDark uppercase mt-0.5">
                            Research Peptides
                          </span>
                        </div>
                      </div>

                      {/* Eyebrow */}
                      <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-trl-tealDark mb-2.5">
                        Restricted Access · 21+
                      </p>

                      {/* Main Title */}
                      <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.015em] text-trl-black leading-[1.06] mb-4 font-sans">
                        Age Verification
                      </h2>

                      <div className="w-10 h-[2px] bg-trl-teal mb-5" />

                      {/* Research Purposes Statement */}
                      <div className="rounded-xl bg-trl-tealSoft border border-trl-black/10 p-4 mb-5">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-trl-black mb-1.5">
                          <ShieldCheck className="w-4 h-4 text-trl-tealDark shrink-0" />
                          <span>Laboratory Research Use Only</span>
                        </div>
                        <p className="text-xs text-trl-black/60 leading-relaxed">
                          All compounds offered by True Science Lab are strictly for in-vitro
                          laboratory research and scientific investigation. Not for human
                          consumption, supplements, or diagnostic use.
                        </p>
                      </div>

                      <p className="text-xs sm:text-[13px] font-bold text-trl-black leading-relaxed mb-7">
                        By entering, you confirm that you are 21 years of age or older and a
                        qualified researcher.
                      </p>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleConfirm}
                          className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-trl-black hover:bg-trl-tealDark active:scale-[0.99] text-white text-xs font-bold uppercase tracking-[0.14em] transition-all shadow-sm cursor-pointer"
                        >
                          <span>I Am 21 or Older</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </button>

                        <button
                          type="button"
                          onClick={handleDeny}
                          className="px-6 py-3.5 rounded-full border border-trl-black/15 bg-white hover:bg-trl-cream text-trl-black text-xs font-bold uppercase tracking-[0.12em] transition-all cursor-pointer"
                        >
                          Under 21
                        </button>
                      </div>
                    </div>

                    {/* Footer Legal Links */}
                    <p className="text-[10px] uppercase tracking-wider text-trl-black/50 mt-7 pt-4 border-t border-trl-black/10">
                      By entering, you agree to our{" "}
                      <Link
                        href="/terms-and-conditions"
                        className="text-trl-black hover:text-trl-tealDark underline underline-offset-2 transition-colors"
                      >
                        Terms &amp; Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-trl-black hover:text-trl-tealDark underline underline-offset-2 transition-colors"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>

                  {/* Right Column: True Science Lab Laboratory Visual */}
                  <div className="relative min-h-[300px] md:min-h-[480px] bg-trl-black overflow-hidden flex flex-col justify-end">
                    <Image
                      src="/assets/brand/tsl-retatrutide-vial.png"
                      alt="True Science Lab Retatrutide 10 MG laboratory vial"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover object-center opacity-85"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-trl-black/95 via-trl-black/30 to-trl-black/50" />

                    <div className="relative z-10 p-6 sm:p-8 lg:p-9 select-none pointer-events-none flex flex-col items-start">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-trl-teal/20 border border-trl-teal/40 text-trl-teal text-[10px] font-bold tracking-[0.18em] uppercase mb-3">
                        Purity Guaranteed
                      </span>
                      <p className="font-sans text-3xl sm:text-[36px] font-extrabold tracking-tight text-white leading-none">
                        ≥99% HPLC
                      </p>
                      <p className="font-sans text-xl sm:text-2xl font-semibold tracking-tight text-white/90 leading-tight mt-1">
                        Verified Every Lot
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Denied State */
                <motion.div
                  key="denied"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 sm:p-14 text-center max-w-lg mx-auto bg-white"
                >
                  <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-trl-tealSoft border border-trl-black/10 flex items-center justify-center text-trl-tealDark">
                    <Lock className="w-6 h-6" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-trl-black mb-3 font-sans">
                    Access Restricted
                  </h3>

                  <p className="text-xs sm:text-sm text-trl-black/60 leading-relaxed mb-6">
                    You must be at least 21 years of age to access True Science Lab and order
                    laboratory research compounds.
                  </p>

                  <button
                    type="button"
                    onClick={handleGoBack}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-trl-black hover:bg-trl-tealDark text-white text-xs font-bold uppercase tracking-[0.12em] transition-all cursor-pointer"
                  >
                    Go Back
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
