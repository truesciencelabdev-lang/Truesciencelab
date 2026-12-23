"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sun,
  ThermometerSnowflake,
  Wind,
} from "lucide-react";
import FAQSection from "@/components/FAQSection";
import { CALCULATOR_FAQS } from "@/lib/calculatorFaqs";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import SyringePistonVisualizer from "@/components/calculator/SyringePistonVisualizer";
import CalculatorHeroVials from "@/components/calculator/CalculatorHeroVials";

const MASS_PRESETS = [2, 3, 5, 10, 15, 30];
const VOLUME_PRESETS = [1, 2, 3];

const CHART_ROWS = [
  { mass: 2, vol: 1, mgml: "2.00", mcgml: "2,000", perTenth: "200 mcg" },
  { mass: 2, vol: 2, mgml: "1.00", mcgml: "1,000", perTenth: "100 mcg" },
  { mass: 2, vol: 3, mgml: "0.67", mcgml: "667", perTenth: "66.7 mcg" },
  { mass: 3, vol: 1, mgml: "3.00", mcgml: "3,000", perTenth: "300 mcg" },
  { mass: 3, vol: 2, mgml: "1.50", mcgml: "1,500", perTenth: "150 mcg" },
  { mass: 3, vol: 3, mgml: "1.00", mcgml: "1,000", perTenth: "100 mcg" },
  { mass: 5, vol: 1, mgml: "5.00", mcgml: "5,000", perTenth: "500 mcg" },
  { mass: 5, vol: 2, mgml: "2.50", mcgml: "2,500", perTenth: "250 mcg" },
  { mass: 5, vol: 3, mgml: "1.67", mcgml: "1,667", perTenth: "166.7 mcg" },
  { mass: 10, vol: 1, mgml: "10.00", mcgml: "10,000", perTenth: "1,000 mcg" },
  { mass: 10, vol: 2, mgml: "5.00", mcgml: "5,000", perTenth: "500 mcg" },
  { mass: 10, vol: 3, mgml: "3.33", mcgml: "3,333", perTenth: "333.3 mcg" },
  { mass: 15, vol: 1, mgml: "15.00", mcgml: "15,000", perTenth: "1,500 mcg" },
  { mass: 15, vol: 2, mgml: "7.50", mcgml: "7,500", perTenth: "750 mcg" },
  { mass: 15, vol: 3, mgml: "5.00", mcgml: "5,000", perTenth: "500 mcg" },
  { mass: 30, vol: 1, mgml: "30.00", mcgml: "30,000", perTenth: "3,000 mcg" },
  { mass: 30, vol: 2, mgml: "15.00", mcgml: "15,000", perTenth: "1,500 mcg" },
  { mass: 30, vol: 3, mgml: "10.00", mcgml: "10,000", perTenth: "1,000 mcg" },
];

type GuideTab = "procedure" | "matrix" | "storage" | "glossary";

export default function PeptideCalculatorClient() {
  const [mass, setMass] = useState<number>(5);
  const [volume, setVolume] = useState<number>(2);
  const [activeGuide, setActiveGuide] = useState<GuideTab>("procedure");

  const isValid = !isNaN(mass) && !isNaN(volume) && mass > 0 && volume > 0;
  const mgPerMl = isValid ? mass / volume : 0;
  const mcgPerMl = isValid ? mgPerMl * 1000 : 0;

  const handleReset = () => {
    setMass(5);
    setVolume(2);
  };

  return (
    <div className="min-h-screen bg-white text-trl-black font-sans overflow-x-clip">
      {/* ===================================================================== */}
      {/* 1. HERO BAND (MATCHING HOMEPAGE OCEAN-TEAL TO NAVY STUDIO GRADIENT)   */}
      {/* ===================================================================== */}
      <section className="relative -mt-[114px] sm:-mt-[138px] pt-[154px] sm:pt-[186px] pb-14 sm:pb-20 bg-[radial-gradient(ellipse_at_bottom_right,_#3A8D94_0%,_#1A4B5A_48%,_#0D1F30_100%)] text-white overflow-hidden">
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
          <div className="mb-6 flex justify-center sm:justify-start [&_a]:text-white/70 [&_a:hover]:text-white [&_span]:text-white/90 [&_svg]:text-white/40">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: "Concentration Calculator" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-center sm:text-left">
              <span className="font-ui inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-trl-teal text-[10.5px] font-semibold uppercase tracking-[0.16em]">
                <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
                True Science Lab · Bench Tool
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.06] text-white">
                Peptide Reconstitution Calculator
              </h1>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl mx-auto sm:mx-0">
                Set <strong className="text-white font-semibold">vial mass (mg)</strong> and{" "}
                <strong className="text-white font-semibold">diluent volume (mL)</strong> to
                read the concentration in{" "}
                <strong className="text-white font-semibold">mg/mL</strong> and{" "}
                <strong className="text-white font-semibold">mcg/mL</strong> as you type.
              </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2">
              {["Research Use Only", "Laboratory Math Only", "No Usage Guidance"].map(
                (pill) => (
                  <span
                    key={pill}
                    className="font-ui inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-white/90 backdrop-blur-md"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-trl-teal shrink-0" />
                    {pill}
                  </span>
                )
              )}
            </div>
            </div>

            <div className="lg:col-span-5">
              <CalculatorHeroVials />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. INTERACTIVE CALCULATOR CONSOLE (LIGHT TRL CARD + MIDNIGHT READOUT) */}
      {/* ===================================================================== */}
      <section
        id="calculator"
        className="trl-wash-band border-b border-trl-black/[0.05] py-12 sm:py-16"
      >
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="trl-card rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-[0_24px_60px_-28px_rgba(10,25,48,0.18)]">
            {/* Console Header */}
            <div className="flex items-center justify-between gap-3 px-5 sm:px-8 py-5 border-b border-trl-black/[0.07] bg-white">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-trl-tealSoft flex items-center justify-center text-trl-tealDark shrink-0">
                  <Calculator className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-trl-black leading-none">
                    Dilution Worksheet
                  </h2>
                  <span className="font-ui block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-trl-tealDark mt-1">
                    Mass Per Volume
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="trl-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/50 text-xs font-semibold text-trl-black cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Two-Column Console Body: Light Controls Left + Midnight Navy Gauge Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-8 bg-white">
              {/* Left: Inputs & Presets */}
              <div className="lg:col-span-7 space-y-6">
                {/* Vial Mass */}
                <div className="rounded-[22px] bg-[#F6F8FC] border border-trl-black/[0.07] p-5 space-y-3">
                  <label
                    htmlFor="calc-mass"
                    className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-trl-black/70"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Scale className="w-4 h-4 text-trl-tealDark" />
                      Vial Mass (mg)
                    </span>
                    <span className="font-ui text-xs font-bold text-trl-tealDark bg-trl-tealSoft px-2.5 py-0.5 rounded-full">
                      {mass || 0} mg
                    </span>
                  </label>

                  <input
                    id="calc-mass"
                    type="number"
                    min={0.1}
                    step="any"
                    value={Number.isNaN(mass) ? "" : mass}
                    onChange={(e) => setMass(parseFloat(e.target.value))}
                    className="w-full rounded-2xl bg-white border border-trl-black/10 px-4 py-3 text-base font-bold text-trl-black focus:outline-none focus:border-trl-tealDark transition-colors"
                  />

                  <div className="flex flex-wrap gap-2 pt-1">
                    {MASS_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMass(preset)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          mass === preset
                            ? "bg-trl-black text-white shadow-2xs"
                            : "bg-white text-slate-600 border border-trl-black/8 hover:bg-trl-tealSoft hover:text-trl-tealDark"
                        }`}
                      >
                        {preset} mg
                      </button>
                    ))}
                  </div>
                </div>

                {/* Diluent Volume */}
                <div className="rounded-[22px] bg-[#F6F8FC] border border-trl-black/[0.07] p-5 space-y-3">
                  <label
                    htmlFor="calc-volume"
                    className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-trl-black/70"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-trl-tealDark" />
                      Diluent Volume (mL)
                    </span>
                    <span className="font-ui text-xs font-bold text-trl-tealDark bg-trl-tealSoft px-2.5 py-0.5 rounded-full">
                      {volume || 0} mL
                    </span>
                  </label>

                  <input
                    id="calc-volume"
                    type="number"
                    min={0.1}
                    step="any"
                    value={Number.isNaN(volume) ? "" : volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-full rounded-2xl bg-white border border-trl-black/10 px-4 py-3 text-base font-bold text-trl-black focus:outline-none focus:border-trl-tealDark transition-colors"
                  />

                  <div className="flex flex-wrap gap-2 pt-1">
                    {VOLUME_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setVolume(preset)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          volume === preset
                            ? "bg-trl-black text-white shadow-2xs"
                            : "bg-white text-slate-600 border border-trl-black/8 hover:bg-trl-tealSoft hover:text-trl-tealDark"
                        }`}
                      >
                        {preset} mL
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Midnight Navy Readout Card (matching HomeClient's dark surface cards) */}
              <div className="lg:col-span-5 trl-night-surface rounded-[24px] p-6 sm:p-7 text-white flex flex-col justify-between gap-6 shadow-[0_20px_50px_-24px_rgba(10,25,48,0.45)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-trl-teal">
                    Nominal Concentration
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-semibold text-white/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
                    Live
                  </span>
                </div>

                {/* Radial Gauge + Dual Metrics */}
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
                  <div className="relative w-36 h-36 shrink-0">
                    <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
                      <circle
                        cx="80"
                        cy="80"
                        r="68"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="10"
                      />
                      <motion.circle
                        cx="80"
                        cy="80"
                        r="68"
                        fill="none"
                        stroke="#2EE6B8"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 68}
                        animate={{
                          strokeDashoffset: 2 * Math.PI * 68 * (1 - Math.min(mgPerMl, 30) / 30),
                        }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-3xl font-extrabold text-white tabular-nums">
                        {isValid ? mgPerMl.toFixed(2) : "0.00"}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                        mg / mL
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-1 gap-4 w-full text-center sm:text-left">
                    <div>
                      <span className="block text-[10.5px] uppercase tracking-[0.14em] text-white/55">
                        mg per mL
                      </span>
                      <div className="mt-1 text-2xl sm:text-3xl font-bold text-trl-teal tabular-nums">
                        {isValid ? mgPerMl.toFixed(2) : "—"}
                      </div>
                    </div>
                    <div>
                      <span className="block text-[10.5px] uppercase tracking-[0.14em] text-white/55">
                        mcg per mL
                      </span>
                      <div className="mt-1 text-2xl sm:text-3xl font-bold text-white tabular-nums">
                        {isValid ? Math.round(mcgPerMl).toLocaleString() : "—"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Formula Strip */}
                <div className="pt-4 border-t border-white/12 text-xs text-white/75 flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-mono">
                    {isValid
                      ? `${mass} mg ÷ ${volume} mL = ${mgPerMl.toFixed(2)} mg/mL (${Math.round(mcgPerMl).toLocaleString()} mcg/mL)`
                      : "Both values must be above zero."}
                  </span>
                </div>
              </div>
            </div>

            {/* Volumetric Draw Visualizer Stage */}
            <div className="bg-[#0B0F0E] border-t border-trl-black/10 p-5 sm:p-8 text-white">
              <SyringePistonVisualizer
                massMg={mass}
                volumeMl={volume}
                onMassChange={(m) => setMass(m)}
                onVolumeChange={(v) => setVolume(v)}
                className="!mt-0 !pt-0 !border-t-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. BENCH REFERENCE MANUAL (LIGHT PILL SWITCHER + CRISP CARDS)         */}
      {/* ===================================================================== */}
      <section className="py-16 sm:py-20 max-w-[1392px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
              Bench Notes
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-trl-black">
              Reconstitution Guide
            </h2>
          </div>

          {/* Horizontal Pill Switcher (matching Shop / Homepage pill tabs) */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "procedure", num: "01", title: "Method & Errors", icon: FlaskConical },
                { id: "matrix", num: "02", title: "Concentration Chart", icon: FileSpreadsheet },
                { id: "storage", num: "03", title: "Storage & Handling", icon: ThermometerSnowflake },
                { id: "glossary", num: "04", title: "Terms", icon: CheckCircle2 },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeGuide === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveGuide(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-trl-black text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-trl-tealSoft hover:text-trl-tealDark"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${active ? "text-trl-teal" : "text-trl-tealDark"}`}
                  />
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      active ? "text-trl-teal" : "text-slate-400"
                    }`}
                  >
                    {tab.num}
                  </span>
                  <span>{tab.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Light Stage */}
        <div className="trl-card rounded-[28px] p-6 sm:p-10 bg-white">
          <motion.div
            key={activeGuide}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {activeGuide === "procedure" && (
              <div className="space-y-8">
                <div>
                  <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                    Three-Step Procedure
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-trl-black mt-1">
                    Prep, Transfer, Then Dissolve
                  </h3>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        step: "01 · Prep",
                        body: "Leave the sealed vial at room temperature for 20–30 minutes before opening, and follow your laboratory's aseptic technique.",
                      },
                      {
                        step: "02 · Transfer",
                        body: "Use a calibrated pipette to run the measured diluent slowly down the inside wall, so it never strikes the cake.",
                      },
                      {
                        step: "03 · Dissolve",
                        body: "Swirl until no powder remains visible. Shaking or vortexing creates foam, which can make a peptide clump.",
                      },
                    ].map((card) => (
                      <div
                        key={card.step}
                        className="p-5 rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.06] space-y-2"
                      >
                        <div className="font-ui text-xs font-bold uppercase tracking-wider text-trl-tealDark">
                          {card.step}
                        </div>
                        <p className="text-xs sm:text-[13px] text-trl-muted leading-relaxed">
                          {card.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-trl-black/[0.08]">
                  <h4 className="font-display text-base font-semibold text-trl-black mb-3">
                    Five Bench Mistakes to Avoid
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-[13px] text-trl-muted">
                    <li>
                      • <strong className="text-trl-black">Shaking or vortexing:</strong>{" "}
                      Creates foam, where peptides unfold and aggregate.
                    </li>
                    <li>
                      • <strong className="text-trl-black">Adding diluent too fast:</strong>{" "}
                      Splashing against the powder can cause foam.
                    </li>
                    <li>
                      • <strong className="text-trl-black">Unsterilized diluent:</strong>{" "}
                      Can bring microbes and unwanted ions into solution.
                    </li>
                    <li>
                      • <strong className="text-trl-black">Mixing up mg and mcg:</strong> 1,000
                      mcg make 1 mg, so write every unit.
                    </li>
                    <li>
                      • <strong className="text-trl-black">Refreezing a solution:</strong>{" "}
                      Split it into single-use aliquots before freezing.
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeGuide === "matrix" && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                      Common Vial Sizes
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-trl-black mt-1">
                      Nominal Concentration Values
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-trl-muted">
                    Select a row to fill the calculator
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-trl-black/[0.08]">
                  <table className="w-full text-left text-xs sm:text-[13px]">
                    <thead className="bg-trl-black text-white uppercase tracking-wider text-[10.5px]">
                      <tr>
                        <th className="py-3.5 px-4">Vial Mass</th>
                        <th className="py-3.5 px-4">Diluent</th>
                        <th className="py-3.5 px-4">mg / mL</th>
                        <th className="py-3.5 px-4">mcg / mL</th>
                        <th className="py-3.5 px-4">In 0.1 mL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-trl-black/[0.06] bg-white">
                      {CHART_ROWS.map((row, idx) => {
                        const isSelected = mass === row.mass && volume === row.vol;
                        return (
                          <tr
                            key={idx}
                            onClick={() => {
                              setMass(row.mass);
                              setVolume(row.vol);
                            }}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-trl-tealSoft/70 font-semibold text-trl-black"
                                : "hover:bg-[#F6F8FC] text-slate-700"
                            }`}
                          >
                            <td className="py-2.5 px-4 font-semibold text-trl-black">
                              {row.mass} mg
                            </td>
                            <td className="py-2.5 px-4">{row.vol} mL</td>
                            <td className="py-2.5 px-4 tabular-nums">{row.mgml} mg/mL</td>
                            <td className="py-2.5 px-4 tabular-nums">{row.mcgml} mcg/mL</td>
                            <td className="py-2.5 px-4 text-trl-tealDark font-semibold tabular-nums">
                              {row.perTenth}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeGuide === "storage" && (
              <div className="space-y-6">
                <div>
                  <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                    Temperature Guide
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-trl-black mt-1">
                    Storing Vials &amp; Solutions
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.06] space-y-2.5">
                    <span className="w-9 h-9 rounded-xl bg-trl-tealSoft text-trl-tealDark inline-flex items-center justify-center">
                      <ThermometerSnowflake className="w-4 h-4" />
                    </span>
                    <div className="font-display text-sm font-semibold text-trl-black">
                      Sealed Vials (-20°C)
                    </div>
                    <p className="text-xs sm:text-[13px] text-trl-muted leading-relaxed">
                      Generally stable for 24 months or longer at -20°C (-80°C for archiving).
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.06] space-y-2.5">
                    <span className="w-9 h-9 rounded-xl bg-trl-tealSoft text-trl-tealDark inline-flex items-center justify-center">
                      <Sun className="w-4 h-4" />
                    </span>
                    <div className="font-display text-sm font-semibold text-trl-black">
                      Solutions (2–8°C)
                    </div>
                    <p className="text-xs sm:text-[13px] text-trl-muted leading-relaxed">
                      Keep dark. Around 28 days in bacteriostatic water: a reference, not a
                      guarantee.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.06] space-y-2.5">
                    <span className="w-9 h-9 rounded-xl bg-trl-tealSoft text-trl-tealDark inline-flex items-center justify-center">
                      <Wind className="w-4 h-4" />
                    </span>
                    <div className="font-display text-sm font-semibold text-trl-black">
                      Gentle Handling
                    </div>
                    <p className="text-xs sm:text-[13px] text-trl-muted leading-relaxed">
                      Swirl, never shake. Keep vials closed; avoid repeated freeze–thaw.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeGuide === "glossary" && (
              <div className="space-y-5">
                <div>
                  <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                    Glossary
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-trl-black mt-1">
                    Four Terms Defined
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      term: "Lyophilized Cake",
                      def: "Peptide solid remaining in the vial once freeze-drying has removed water.",
                    },
                    {
                      term: "Diluent",
                      def: "Liquid that dissolves the dry peptide, such as sterile water or buffer.",
                    },
                    {
                      term: "Nominal Concentration",
                      def: "The mg/mL figure from dividing labeled vial mass by diluent volume.",
                    },
                    {
                      term: "Aliquot",
                      def: "Single-use portion of a stock solution, separated to avoid repeated freeze–thaw.",
                    },
                  ].map((item) => (
                    <div
                      key={item.term}
                      className="p-5 rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.06] space-y-1.5"
                    >
                      <h4 className="font-display text-sm font-semibold text-trl-black">
                        {item.term}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-trl-muted leading-relaxed">
                        {item.def}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. UNIFIED FAQ & CATALOG CTA + RUO NOTICE                             */}
      {/* ===================================================================== */}
      <FAQSection
        id="faq-section"
        showMarqueeStrip={false}
        title={
          <>
            FAQ: Dilution,
            <br />
            Units, Storage
          </>
        }
        faqs={CALCULATOR_FAQS}
      />

      <section className="py-12 px-4 sm:px-6 bg-white border-t border-trl-black/[0.06]">
        <div className="max-w-[1392px] mx-auto space-y-6">
          {/* RUO Notice Card */}
          <div className="rounded-[24px] bg-[#F6F8FC] border border-trl-black/[0.07] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-100/80 text-amber-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-sm font-semibold text-trl-black">
                  RUO Notice: For Laboratory Research Only
                </h4>
                <p className="text-xs sm:text-[13px] text-trl-muted leading-relaxed max-w-3xl">
                  Everything on this page is for in-vitro laboratory research by trained
                  professionals, never for human or veterinary use. The calculator does
                  concentration arithmetic and gives no dosing or usage advice.
                </p>
              </div>
            </div>

            <Link
              href="/shop"
              className="trl-pill shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-6 py-3 text-xs font-semibold"
            >
              <span>View Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
