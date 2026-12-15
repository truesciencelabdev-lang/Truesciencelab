import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export function CalculatorHero() {
  return (
    <div className="w-full bg-[#060B18]">
      <div className="w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)] mx-auto pt-28 sm:pt-32 md:pt-36 pb-8">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-block px-3.5 py-1 mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#9A7B56] bg-[#EFEAE0] border border-[#9A7B56]/30 rounded-full uppercase">
              Research Tool
            </div>
            <h1 className="font-editorial-serif text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-normal text-white tracking-tight leading-[1.04] mb-3 sm:mb-4">
              Peptide Reconstitution Calculator
            </h1>
            <div className="text-xs md:text-sm text-[#6E655D] mb-3 sm:mb-4">
              By{" "}
              <Link href="/about-us" className="text-[#3E5850] font-semibold hover:underline">
                Axiom One Research Team
              </Link>{" "}
              · Last updated November 2026
            </div>
            <p className="text-[#5C544D] text-xs sm:text-sm md:text-base font-normal max-w-2xl leading-relaxed">
              Peptide reconstitution is the process of dissolving a lyophilized peptide powder in a measured volume of diluent to produce a solution of known strength. Enter your vial mass and diluent volume to compute working concentrations in mg/mL and mcg/mL.
            </p>
          </motion.div>
        </div>

        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full h-[380px] sm:h-[440px] md:h-[520px] rounded-[24px] md:rounded-[32px] overflow-hidden mb-4 sm:mb-6 shadow-[0_24px_60px_rgba(28,20,16,0.16)] border border-[#0B162C]/10 group cursor-pointer bg-[#1C1410]"
        >
          <Image
            src="/assets/calculator/heramino-warm-calculator-hero.png"
            alt="Axiom One Research Warm Laboratory Calculator & Reconstitution Desk"
            fill
            priority
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover object-center group-hover:scale-101 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410]/85 via-[#1C1410]/25 to-transparent pointer-events-none" />

          <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-28 z-20 pointer-events-none">
            <div className="bg-[#1C1410]/65 backdrop-blur-md border border-[#D2B48C]/25 rounded-2xl p-4 sm:p-6 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
              <span className="bg-[#D2B48C]/20 text-[#D2B48C] border border-[#D2B48C]/30 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full mb-2 sm:mb-3 inline-block">
                Scope
              </span>
              <p className="text-[#FFFFFF] text-xs sm:text-sm md:text-base font-normal tracking-wide leading-relaxed line-clamp-3 sm:line-clamp-none">
                This tool performs concentration arithmetic only: vial mass in milligrams plus diluent volume in milliliters returns mg/mL and mcg/mL. It produces no dose figures, administration guidance, or protocol advice.
              </p>
            </div>
          </div>

          <div className="absolute bottom-8 right-8 z-20 w-12 h-12 bg-[#060B18]/15 backdrop-blur-md rounded-full items-center justify-center border border-[#D2B48C]/35 text-[#FFFFFF] transition-transform duration-500 group-hover:scale-110 group-hover:bg-[#060B18] group-hover:text-[#1C1410] hidden sm:flex">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white rounded-[20px] p-6 sm:p-8 flex items-end justify-between hover:shadow-md transition-all duration-300 cursor-default border border-[#0B162C]/10 shadow-2xs"
          >
            <div className="flex flex-col">
              <span className="font-editorial-serif text-2xl sm:text-3xl font-normal text-white tracking-tight leading-tight">
                Any Vial Size
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-[#8C7B68] uppercase tracking-[0.16em] mt-1.5">
                Works With Any Vial Size
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#1C1410] text-[#FFFFFF] flex items-center justify-center mb-1">
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#DDD3C4] rounded-[20px] p-6 sm:p-8 flex justify-between relative hover:shadow-md transition-all duration-300 cursor-default border border-[#0B162C]/10 shadow-2xs"
          >
            <div className="flex flex-col justify-end h-full">
              <span className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#1C1410] tracking-tight leading-tight">
                Full Working
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-[#4A433D] uppercase tracking-[0.12em] mt-1.5 leading-relaxed">
                Step-by-step arithmetic before you record it
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-[#1C1410] rounded-[20px] p-6 sm:p-8 flex items-end relative border border-[#D2B48C]/20 shadow-[0_10px_28px_rgba(28,20,16,0.16)] cursor-default"
          >
            <div className="flex flex-col">
              <span className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#FFFFFF] tracking-tight leading-tight">
                Research Use Only
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-[#D2B48C] uppercase tracking-[0.16em] mt-1.5">
                Laboratory Research Use Only
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
