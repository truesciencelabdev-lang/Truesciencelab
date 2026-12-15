"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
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
import ScrollRevealText from "@/components/ScrollRevealText";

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
    <div className="min-h-screen bg-[#0B0F0E] text-white font-sans selection:bg-[#2EE6B8]/15 selection:text-white">
      {/* ===================================================================== */}
      {/* 1. SLIM INTRO STRIP — breadcrumb, badge, headline. No boxed photo.    */}
      {/* ===================================================================== */}
      <section className="pt-8 sm:pt-12 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="mb-6 flex justify-center">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Research Tools", href: "/blog" },
              { label: "Reconstitution Calculator" },
            ]}
          />
        </div>

        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#0B0F0E] text-white text-[10.5px] font-bold uppercase tracking-[0.18em]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6B8]" />
          TRL Research Analytical Tool
        </span>

        <ScrollRevealText
          as="h1"
          lines={["Peptide Concentration Calculator"]}
          amount={0}
          stagger={0.05}
          blurAmount={8}
          riseDistance={16}
          className="font-butler text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-[-0.015em] mt-5"
        />

        <p className="text-xs sm:text-sm text-slate-300 leading-[1.7] mt-4 max-w-2xl mx-auto">
          Dissolving a lyophilized peptide in a measured diluent volume establishes working strength. Enter <strong className="text-white">vial mass (mg)</strong> and <strong className="text-white">diluent volume (mL)</strong> below to compute concentration in <strong className="text-white">mg/mL</strong> and <strong className="text-white">mcg/mL</strong> — in real time.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 mt-5 text-[11px] font-bold uppercase tracking-wider text-[#2EE6B8]">
          <span>Research Use Only</span>
          <span className="w-1 h-1 rounded-full bg-stone-300" />
          <span>No Dosing Guidance</span>
          <span className="w-1 h-1 rounded-full bg-stone-300" />
          <span>Pure Concentration Math</span>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. UNIFIED LIVE CONSOLE — one dark instrument panel: inputs, radial   */}
      {/*    gauge and the syringe draw-visual all react together.             */}
      {/* ===================================================================== */}
      <section
        id="calculator"
        className="px-4 sm:px-6 lg:px-8 max-w-7xl lg:max-w-[1400px] mx-auto pb-10 sm:pb-14"
      >
        <div className="relative rounded-2xl bg-[#0B0F0E] border border-white/10 shadow-[0_30px_70px_rgba(7,20,43,0.2)] overflow-hidden">
          {/* Ambient grid texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Console header bar */}
          <div className="relative z-10 flex items-center justify-between gap-3 px-5 sm:px-8 py-5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[4px] bg-[#2EE6B8]/25 border border-[#2EE6B8]/30 flex items-center justify-center text-[#2EE6B8]">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-butler text-lg sm:text-xl font-normal text-white leading-none">
                  Concentration Console
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2EE6B8]">
                  Live Calculation
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white/10 hover:bg-white/15 text-[10.5px] font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Inputs row */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-5 px-5 sm:px-8 pt-6">
            {/* Vial Mass */}
            <div className="space-y-2.5">
              <label
                htmlFor="calc-mass"
                className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-slate-300"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-[#2EE6B8]" />
                  Vial Mass (mg)
                </span>
                <span className="text-[#2EE6B8]">{mass || 0} mg</span>
              </label>
              <input
                id="calc-mass"
                type="number"
                min={0.1}
                step="any"
                value={Number.isNaN(mass) ? "" : mass}
                onChange={(e) => setMass(parseFloat(e.target.value))}
                className="w-full px-4 py-3 rounded-[4px] bg-white/5 border border-white/15 text-white text-sm font-bold focus:outline-none focus:border-[#2EE6B8]"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {MASS_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setMass(preset)}
                    className={`px-3 py-1 rounded-[4px] text-[11px] font-bold transition-all cursor-pointer ${
                      mass === preset
                        ? "bg-[#2EE6B8] text-white"
                        : "bg-white/10 text-slate-300 hover:bg-white/20"
                    }`}
                  >
                    {preset} mg
                  </button>
                ))}
              </div>
            </div>

            {/* Diluent Volume */}
            <div className="space-y-2.5">
              <label
                htmlFor="calc-volume"
                className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-slate-300"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-[#2EE6B8]" />
                  Diluent Volume (mL)
                </span>
                <span className="text-[#2EE6B8]">{volume || 0} mL</span>
              </label>
              <input
                id="calc-volume"
                type="number"
                min={0.1}
                step="any"
                value={Number.isNaN(volume) ? "" : volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full px-4 py-3 rounded-[4px] bg-white/5 border border-white/15 text-white text-sm font-bold focus:outline-none focus:border-[#2EE6B8]"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {VOLUME_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setVolume(preset)}
                    className={`px-3 py-1 rounded-[4px] text-[11px] font-bold transition-all cursor-pointer ${
                      volume === preset
                        ? "bg-[#2EE6B8] text-white"
                        : "bg-white/10 text-slate-300 hover:bg-white/20"
                    }`}
                  >
                    {preset} mL
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Readout row: radial gauge + numeric breakdown, side by side */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[auto_1fr] items-center gap-6 sm:gap-10 px-5 sm:px-8 py-7 mt-6 border-t border-white/10">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto shrink-0">
              <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
                <circle cx="80" cy="80" r="68" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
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
                <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                  {isValid ? mgPerMl.toFixed(2) : "0.00"}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/50">
                  mg / mL
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-white/50">
                  mg per mL
                </span>
                <div className="mt-1 text-2xl sm:text-3xl font-bold text-[#2EE6B8]">
                  {isValid ? mgPerMl.toFixed(2) : "—"}
                </div>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-white/50">
                  mcg per mL
                </span>
                <div className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                  {isValid ? Math.round(mcgPerMl).toLocaleString() : "—"}
                </div>
              </div>
              <div className="col-span-2 pt-3 border-t border-white/10 text-[11px] text-slate-300">
                {isValid
                  ? `${mass} mg ÷ ${volume} mL = ${mgPerMl.toFixed(2)} mg/mL (${Math.round(mcgPerMl).toLocaleString()} mcg/mL)`
                  : "Enter positive numbers for both vial mass and diluent volume."}
              </div>
            </div>
          </div>

          {/* Syringe draw stage — light panel inset into the dark console */}
          <div className="relative z-10 bg-[#121917] rounded-t-2xl sm:rounded-t-[28px] border-t border-white/10 p-5 sm:p-8">
            <SyringePistonVisualizer
              massMg={mass}
              volumeMl={volume}
              onMassChange={(m) => setMass(m)}
              onVolumeChange={(v) => setVolume(v)}
              className="!mt-0 !pt-0 !border-t-0"
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. BENCH REFERENCE MANUAL — horizontal segmented stepper, full-width  */}
      {/*    stage below. No sidebar-and-box template pattern.                 */}
      {/* ===================================================================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl lg:max-w-[1400px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#2EE6B8] mb-1.5">
            Bench Reference
          </span>
          <ScrollRevealText
            as="h2"
            lines="Reconstitution Manual"
            fromColor="rgba(70,96,83,0.25)"
            toColor="#FFFFFF"
            amount={0.4}
            className="font-butler text-3xl sm:text-4xl font-normal"
          />
        </div>

        {/* Horizontal segmented module switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {(
            [
              { id: "procedure", num: "01", title: "Procedure & Mistakes", icon: FlaskConical },
              { id: "matrix", num: "02", title: "Concentration Matrix", icon: FileSpreadsheet },
              { id: "storage", num: "03", title: "Storage & Degradation", icon: ThermometerSnowflake },
              { id: "glossary", num: "04", title: "Analytical Glossary", icon: CheckCircle2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeGuide === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveGuide(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0B0F0E] border-[#0B0F0E] text-white shadow-sm"
                    : "bg-white border-white/10 text-slate-300 hover:border-[#0B0F0E] hover:text-[#0B0F0E]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? "text-[#2EE6B8]" : "text-[#2EE6B8]"}`} />
                <span className={`text-[9.5px] font-bold uppercase tracking-widest ${active ? "text-[#2EE6B8]" : "text-slate-400"}`}>
                  {tab.num}
                </span>
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Full-width dynamic stage */}
        <div className="bg-[#121917] rounded-xl border border-white/10 p-6 sm:p-10 shadow-2xs">
          <motion.div
            key={activeGuide}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {activeGuide === "procedure" && (
              <div className="space-y-8">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#2EE6B8]">
                    Three Physical Steps
                  </span>
                  <h3 className="font-butler text-2xl sm:text-3xl font-normal text-white mt-1">
                    Prep, Transfer &amp; Gentle Dissolution
                  </h3>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        step: "01 · Prep",
                        body: "Allow the sealed lyophilized vial to equilibrate to room temperature (20–30 min) and swab the rubber stopper with sterile alcohol.",
                      },
                      {
                        step: "02 · Transfer",
                        body: "Draw the measured diluent volume into a sterile syringe and angle the needle along the interior glass wall to release gently.",
                      },
                      {
                        step: "03 · Dissolve",
                        body: "Swirl slowly until the lyophilized cake dissolves completely. Never shake or vortex vigorously to avoid peptide shear.",
                      },
                    ].map((card) => (
                      <div
                        key={card.step}
                        className="p-5 rounded-lg bg-white border border-white/10 space-y-2"
                      >
                        <div className="text-xs font-bold uppercase tracking-wider text-[#2EE6B8]">
                          {card.step}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{card.body}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
                    Five Common Errors That Compromise a Vial
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                    <li>• <strong className="text-white">Shaking instead of swirling:</strong> Mechanical shear causes foaming and structural aggregation.</li>
                    <li>• <strong className="text-white">Blasting diluent straight onto the cake:</strong> Direct jet impact damages delicate peptide bonds.</li>
                    <li>• <strong className="text-white">Using tap or non-sterile water:</strong> Introduces microbes and trace ions that degrade solutions.</li>
                    <li>• <strong className="text-white">Decimal-place confusion (mg vs mcg):</strong> 1 mg equals 1,000 mcg — always check unit labels.</li>
                    <li>• <strong className="text-white">Repeated freeze-thaw cycles:</strong> Aliquot working volumes instead of refreezing reconstituted vials.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeGuide === "matrix" && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#2EE6B8]">
                      Interactive Lookup Table
                    </span>
                    <h3 className="font-butler text-2xl sm:text-3xl font-normal text-white mt-1">
                      Standard Concentration Reference
                    </h3>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Click any row to load into calculator
                  </span>
                </div>

                <div className="overflow-x-auto rounded-lg border border-white/10 bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0B0F0E] text-white uppercase tracking-wider text-[10.5px]">
                      <tr>
                        <th className="py-3 px-4">Vial Mass</th>
                        <th className="py-3 px-4">Diluent</th>
                        <th className="py-3 px-4">mg / mL</th>
                        <th className="py-3 px-4">mcg / mL</th>
                        <th className="py-3 px-4">Per 0.1 mL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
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
                                ? "bg-[#2EE6B8]/20 font-bold text-white"
                                : "hover:bg-[#121917] text-slate-200"
                            }`}
                          >
                            <td className="py-2.5 px-4">{row.mass} mg</td>
                            <td className="py-2.5 px-4">{row.vol} mL</td>
                            <td className="py-2.5 px-4">{row.mgml} mg/mL</td>
                            <td className="py-2.5 px-4">{row.mcgml} mcg/mL</td>
                            <td className="py-2.5 px-4 text-[#2EE6B8] font-semibold">{row.perTenth}</td>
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
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#2EE6B8]">
                    Thermal Stability
                  </span>
                  <h3 className="font-butler text-2xl sm:text-3xl font-normal text-white mt-1">
                    Storage &amp; Degradation Controls
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-lg bg-white border border-white/10 space-y-2">
                    <ThermometerSnowflake className="w-5 h-5 text-[#2EE6B8]" />
                    <div className="text-xs font-bold uppercase tracking-wider text-white">
                      Dry Lyophilized (-20°C)
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Sealed dry vials remain stable for 24–36 months at -20°C (or -80°C archival).
                    </p>
                  </div>
                  <div className="p-5 rounded-lg bg-white border border-white/10 space-y-2">
                    <Sun className="w-5 h-5 text-[#2EE6B8]" />
                    <div className="text-xs font-bold uppercase tracking-wider text-white">
                      Reconstituted (2–8°C)
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Keep aqueous solutions refrigerated away from UV light and use within 21–28 days.
                    </p>
                  </div>
                  <div className="p-5 rounded-lg bg-white border border-white/10 space-y-2">
                    <Wind className="w-5 h-5 text-[#2EE6B8]" />
                    <div className="text-xs font-bold uppercase tracking-wider text-white">
                      Minimize Agitation
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Avoid air exposure, repeated thermal cycling, and mechanical shaking.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeGuide === "glossary" && (
              <div className="space-y-5">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#2EE6B8]">
                    Definitions
                  </span>
                  <h3 className="font-butler text-2xl sm:text-3xl font-normal text-white mt-1">
                    Key Reconstitution Terms
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      term: "Lyophilized Cake",
                      def: "Freeze-dried solid peptide powder sealed under vacuum for ambient transit stability.",
                    },
                    {
                      term: "Diluent",
                      def: "Sterile bacteriostatic water or reagent solvent used to dissolve dry peptide mass.",
                    },
                    {
                      term: "Working Concentration",
                      def: "Actual strength of the dissolved solution (mg/mL or mcg/mL) at the bench.",
                    },
                    {
                      term: "Aliquot",
                      def: "Measured sub-volume divided into single-use tubes to prevent repeat freeze-thaw cycles.",
                    },
                  ].map((item) => (
                    <div
                      key={item.term}
                      className="p-4 rounded-lg bg-white border border-white/10"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-1">
                        {item.term}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{item.def}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. UNIFIED FAQ & RUO NOTICE                                           */}
      {/* ===================================================================== */}
      <FAQSection
        id="faq-section"
        title={
          <>
            Calculator FAQ,
            <br />
            Answered Clearly
          </>
        }
        faqs={CALCULATOR_FAQS}
      />

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#0B0F0E] border-t border-white/10">
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto">
          <div className="bg-[#121917] border border-white/10 rounded-xl p-6 sm:p-8 flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#0B0F0E] flex items-center justify-center text-amber-400 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold tracking-wider uppercase text-white">
                Laboratory Research Use Only (RUO) Notice
              </h4>
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                All materials referenced on this page are intended strictly for laboratory and in-vitro research by qualified professionals. They are not drugs, dietary supplements, or cosmetics, and are never intended for human or animal consumption. This calculator performs concentration math only and provides no dosing or protocol advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
