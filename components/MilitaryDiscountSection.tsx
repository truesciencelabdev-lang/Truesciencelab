"use client";

import React, { useActionState, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Lock, Upload, ShieldCheck, User, Mail, ChevronDown, Clock, Award, Circle } from "lucide-react";
import { submitMilitaryDiscountRequest, type MilitaryDiscountFormState } from "@/app/(frontend)/military-discount/actions";
import { compressImage } from "@/lib/client/compressImage";

const BRANCHES = ["Army", "Navy", "Air Force", "Marines", "Coast Guard", "Space Force", "Other"];
const MAX_UPLOAD_BYTES = 3.5 * 1024 * 1024;
const initialState: MilitaryDiscountFormState = { success: false };

interface MilitaryDiscountSectionProps {
  showForm?: boolean;
}

export default function MilitaryDiscountSection({ showForm = false }: MilitaryDiscountSectionProps) {
  const [state, formAction, isPending] = useActionState(submitMilitaryDiscountRequest, initialState);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ─── Homepage 2-Column Split Variant (Military Verification Card) ────────
  if (!showForm) {
    return (
      <section
        id="sec-military"
        style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
        className="relative w-full pt-12 sm:pt-24 pb-14 sm:pb-28 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#EFE9DC] border-y border-[#0B0F0E]/10 overflow-hidden"
      >
        {/* Full-Bleed Military Helmet, US Flag, Sunrise & Olive-Gold Corner Backdrop */}
        <Image
          src="/assets/brand/tsl-military-backdrop.jpg"
          alt="Honoring Military, Veterans, and First Responders"
          fill
          sizes="100vw"
          className="object-cover object-left-bottom select-none pointer-events-none"
        />
        {/* Soft parchment readability wash so left typography stays crisp on all screen widths */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 28% 36%, rgba(244, 238, 226, 0.72) 0%, rgba(244, 238, 226, 0.25) 48%, rgba(244, 238, 226, 0.1) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#EFE9DC]/80 via-[#EFE9DC]/55 to-transparent lg:hidden"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Gold Wreath + Star, Tracked Eyebrow, Serif Display Title & Tribute */}
          <div className="lg:col-span-5 flex flex-col items-center text-center py-2 sm:py-4 lg:py-8">
            {/* Gold Laurel Wreath + Star Emblem */}
            <div className="flex items-center gap-3 mb-4 text-[#8B7240]">
              <span className="w-10 h-px bg-[#8B7240]/60" />
              <div className="relative flex items-center justify-center w-12 h-12">
                <Award className="w-9 h-9 stroke-[1.4]" />
              </div>
              <span className="w-10 h-px bg-[#8B7240]/60" />
            </div>

            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#1C2920]">
              MILITARY &amp; FIRST RESPONDERS
            </span>

            <h2
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              className="mt-3 text-[36px] sm:text-5xl lg:text-[54px] font-medium tracking-[0.02em] leading-[1.02] text-[#1C2920]"
            >
              <span className="block">HONORING</span>
              <span className="block italic font-normal mt-0.5">YOUR SERVICE</span>
            </h2>

            {/* Three Stars + Flanking Gold Rules */}
            <div className="mt-4 sm:mt-5 mb-4 sm:mb-5 flex items-center gap-3 text-[#1C2920]">
              <span className="w-10 h-px bg-[#8B7240]/60" />
              <span className="text-xs tracking-[0.35em]">★ ★ ★</span>
              <span className="w-10 h-px bg-[#8B7240]/60" />
            </div>

            <p
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              className="text-base sm:text-[20px] italic text-[#232F26] leading-snug max-w-[30ch]"
            >
              A sincere thank-you to our military members, veterans, and first responders for their dedication and sacrifice — enjoy 30% off every order.
            </p>
          </div>

          {/* RIGHT CARD: Warm Parchment Service Recognition Form */}
          <div className="lg:col-span-7 relative rounded-[24px] bg-[#FAF6EE]/95 backdrop-blur-md border border-[#D4C7B0] shadow-[0_22px_55px_rgba(24,34,27,0.16)] p-6 sm:p-9 lg:p-10">
            {/* Top-Center Olive-Green Star Bookmark Ribbon */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-11 bg-[#2B392C] flex items-center justify-center shadow-md"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)" }}
            >
              <span className="text-[#F5F1EB] text-sm -mt-1.5">★</span>
            </div>

            <div className="pt-3 text-center">
              <div className="flex items-center justify-center gap-3.5">
                <span className="hidden sm:block w-14 h-px bg-[#8B7240]/45" />
                <h3 className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.26em] text-[#1C2920]">
                  SERVICE RECOGNITION · 30% OFF
                </h3>
                <span className="hidden sm:block w-14 h-px bg-[#8B7240]/45" />
              </div>

              <p
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="mt-2.5 text-[16px] sm:text-[17px] text-[#4C473E] leading-snug max-w-md mx-auto"
              >
                Share a few details about your service. We&apos;re proud to recognize and honor the commitment of our military, veterans, and first responders.
              </p>
            </div>

            {state.success ? (
              <div className="my-8 p-6 rounded-2xl bg-[#0B0F0E] border border-[#0B0F0E]/10 text-center">
                <CheckCircle2 className="w-9 h-9 text-[#059669] mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white">Verification Submitted</h3>
                <p className="mt-1.5 text-xs text-[#5E554D] max-w-sm mx-auto">
                  Thank you for your service. Our team will review your ID and email your 30% standing discount code within 1&ndash;2 business days.
                </p>
              </div>
            ) : (
              <form
                action={(formData) => {
                  if (selectedFile) formData.set("idPhoto", selectedFile);
                  formAction(formData);
                }}
                className="mt-6 flex flex-col gap-4"
              >
                {state.error && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                    {state.error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="home-mil-name" className="text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        FULL NAME *
                      </label>
                      <span className="text-[9px] uppercase tracking-wider text-[#9E958D]">AS ON ID</span>
                    </div>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#9E958D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="home-mil-name"
                        name="fullName"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        className="w-full bg-[#FAF9F7] border border-[#E5E2DC] focus:border-[#0B0F0E] rounded-xl pl-10 pr-3.5 py-3 sm:py-2.5 text-base sm:text-xs text-white placeholder:text-[#9E958D] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="home-mil-email" className="text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        EMAIL ADDRESS *
                      </label>
                      <span className="text-[9px] uppercase tracking-wider text-[#9E958D]">CODE DELIVERY</span>
                    </div>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#9E958D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="home-mil-email"
                        name="email"
                        type="email"
                        required
                        placeholder="Enter your email"
                        className="w-full bg-[#FAF9F7] border border-[#E5E2DC] focus:border-[#0B0F0E] rounded-xl pl-10 pr-3.5 py-3 sm:py-2.5 text-base sm:text-xs text-white placeholder:text-[#9E958D] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service Branch */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="home-mil-branch" className="text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        SERVICE BRANCH *
                      </label>
                      <span className="text-[9px] uppercase tracking-wider text-[#9E958D]">SELECT BRANCH</span>
                    </div>
                    <div className="relative">
                      <Award className="w-4 h-4 text-[#9E958D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="home-mil-branch"
                        name="branch"
                        required
                        defaultValue=""
                        className="w-full bg-[#FAF9F7] border border-[#E5E2DC] focus:border-[#0B0F0E] rounded-xl pl-10 pr-8 py-3 sm:py-2.5 text-base sm:text-xs text-white outline-none appearance-none transition-colors"
                      >
                        <option value="" disabled>Select your branch</option>
                        {BRANCHES.map((branch) => (
                          <option key={branch} value={branch}>{branch}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#9E958D] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* ID Photo */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        ID PHOTO *
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-[#9E958D]">REDACT SSN • MAX 3.5MB</span>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      className="hidden"
                      onChange={async (e) => {
                        setFileError(null);
                        const file = e.target.files?.[0];
                        if (!file) return;
                        if (file.type === "application/pdf") {
                          if (file.size > MAX_UPLOAD_BYTES) {
                            setFileError("PDF must be under 3.5 MB.");
                            return;
                          }
                          setSelectedFile(file);
                          return;
                        }
                        if (!file.type.startsWith("image/")) {
                          setFileError("Please upload a JPG, PNG, WEBP, or PDF file.");
                          return;
                        }
                        try {
                          const compressed = await compressImage(file);
                          if (compressed.size > MAX_UPLOAD_BYTES) {
                            setFileError("Image is too large even after compression.");
                            return;
                          }
                          setSelectedFile(compressed);
                        } catch {
                          setFileError("Could not process this image.");
                        }
                      }}
                    />
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border border-dashed border-[#D5D0C8] hover:border-[#0B0F0E]/50 rounded-xl px-3 py-2 flex items-center justify-between gap-2 bg-[#FAF9F7] cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Upload className="w-4 h-4 text-[#7A7068] shrink-0" />
                        <div className="min-w-0">
                          <span className="block text-[11px] font-medium text-white truncate">
                            {selectedFile ? selectedFile.name : "Upload ID or browse"}
                          </span>
                          <span className="block text-[9px] text-[#9E958D] truncate">
                            CAC, VA Card, DD-214 (PDF, JPG)
                          </span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-md border border-[#E5E2DC] bg-white text-[9px] font-bold uppercase tracking-wider text-[#0B0F0E] shrink-0">
                        CHOOSE
                      </span>
                    </div>
                    {fileError && <span className="block text-red-600 text-[10px] mt-1">{fileError}</span>}
                  </div>
                </div>

                {/* Micro-Row */}
                <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#7A7068]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> PROMPT REVIEW
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-3 h-3" /> STANDING 30%
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Circle className="w-3 h-3" /> ZERO ARCHIVAL
                  </span>
                </div>

                {/* Submit Pill Button */}
                <button
                  disabled={isPending}
                  type="submit"
                  style={{ backgroundColor: "#1E2B22", color: "#F5F1EB" }}
                  className="w-full px-4 py-3.5 rounded-full hover:opacity-90 text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] inline-flex items-center justify-center gap-2.5 transition-opacity disabled:opacity-50 cursor-pointer shadow-sm"
                >
                  <span>{isPending ? "SUBMITTING..." : "SUBMIT FOR VERIFICATION"}</span>
                  <span aria-hidden="true">→</span>
                </button>

                <p className="text-center text-[10px] text-[#9E958D]">
                  Your ID is used only to verify your eligibility for the discount and is deleted once your code is generated.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ─── Full Page Variant with "Verify Your Service" Form ────────────────────
  return (
    <section id="sec-military" className="bg-[#121917] py-16 md:py-24 border-t border-white/10">
      <div className="w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)] max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">

          {/* Left: Image panel */}
          <div className="w-full lg:w-[45%] relative rounded-[22px] md:rounded-[32px] overflow-hidden min-h-[340px] sm:min-h-[420px] md:min-h-[550px] shadow-md group order-2 lg:order-1">
            {/* Overlay badge */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 z-20 bg-white/95 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-2xl shadow-sm border border-white/10">
              <span className="text-white font-bold text-xs sm:text-sm tracking-tight flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-white" /> Honoring Our Heroes
              </span>
            </div>

            <Image
              src="/assets/brand/tsl-military-flag.jpg"
              alt="Military & Veteran Research Discount at True Science Lab"
              fill
              priority
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E]/55 to-transparent pointer-events-none" />

            {/* Privacy card */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 md:bottom-8 md:left-8 md:right-8 z-20 bg-white/95 shadow-lg border border-white/10 rounded-2xl p-4 sm:p-5 md:p-6 transition-transform duration-500 group-hover:-translate-y-2">
              <div className="flex items-start gap-4">
                <div className="mt-0.5 bg-cyan-500/10 border border-cyan-400/30 p-2.5 rounded-full text-white shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-white font-normal text-base tracking-tight mb-1">
                    Your Privacy, Protected
                  </h3>
                  <p className="text-[#64748B] text-xs leading-relaxed">
                    ID photos are reviewed once for verification, then{" "}
                    <span className="font-semibold text-white">permanently deleted</span>. We
                    never store or share your identification.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content + Form */}
          <div className="w-full lg:w-[55%] flex flex-col py-4 lg:py-0 lg:pl-8 order-1 lg:order-2">
            <div className="mb-8">
              {/* Eyebrow */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-800 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider">
                Serve With Honor. Research With Us.
              </span>

              <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-white leading-[1.15] mb-5">
                Military &amp; Veteran <br className="hidden md:inline" />
                Research Discount
              </h2>

              <p className="text-[#64748B] text-base md:text-lg leading-relaxed w-full lg:max-w-[85%]">
                Active-duty service members, veterans and their immediate family qualify for a
                standing discount on every research peptide in our catalogue. Upload a photo of your
                military or veteran identification, and we&apos;ll email your discount code within
                one to two business days. The code applies to your account rather than a single
                order, so you never need to re-verify on repeat purchases.
              </p>

              <h3 className="font-serif font-normal text-xl md:text-2xl text-white mt-8 mb-2">
                How We Handle Your ID Photo
              </h3>
              <p className="text-[#64748B] text-sm md:text-base leading-relaxed w-full lg:max-w-[85%]">
                A human reviewer checks your identification photo once, then deletes it permanently
                from our systems. We do not store it, we do not archive it, and we never share it
                with a third party. We keep one thing only: a flag on your account recording that
                verification succeeded.
              </p>
            </div>

            {/* Form Card */}
            <div className="bg-white rounded-[22px] md:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(3,27,78,0.06)] border border-white/10 w-full mt-auto">
              {state.success ? (
                <div className="flex flex-col items-center justify-center text-center py-8">
                  <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-400/30 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif font-normal text-2xl md:text-3xl text-white mb-4">
                    Request Submitted
                  </h3>
                  <p className="text-[#64748B] text-sm leading-relaxed mb-2 max-w-sm">
                    Thank you for your service. Our team will verify your ID and email your discount
                    code within 1&ndash;2 business days.
                  </p>
                </div>
              ) : (
                <form
                  action={(formData) => {
                    if (selectedFile) formData.set("idPhoto", selectedFile);
                    formAction(formData);
                  }}
                  className="flex flex-col gap-5"
                >
                  <h3 className="font-serif font-normal text-2xl text-white mb-1">
                    Verify Your Service
                  </h3>

                  {state.error && (
                    <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                      {state.error}
                    </div>
                  )}

                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="fullName"
                      className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest pl-1"
                    >
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      name="fullName"
                      id="fullName"
                      placeholder="Jane Doe"
                      className="w-full bg-[#121917] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 outline-none text-base sm:text-sm font-medium text-white placeholder:text-[#94A3B8] border border-white/10 focus:border-[#0B0F0E] focus:ring-1 focus:ring-[#0B0F0E] transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest pl-1"
                    >
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      id="email"
                      placeholder="you@example.com"
                      className="w-full bg-[#121917] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 outline-none text-base sm:text-sm font-medium text-white placeholder:text-[#94A3B8] border border-white/10 focus:border-[#0B0F0E] focus:ring-1 focus:ring-[#0B0F0E] transition-colors"
                    />
                  </div>

                  {/* Service Branch */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="branch"
                      className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest pl-1"
                    >
                      Service Branch
                    </label>
                    <select
                      required
                      name="branch"
                      id="branch"
                      defaultValue=""
                      className="w-full bg-[#121917] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 outline-none text-base sm:text-sm font-medium text-white border border-white/10 focus:border-[#0B0F0E] focus:ring-1 focus:ring-[#0B0F0E] transition-colors appearance-none"
                    >
                      <option value="" disabled>
                        Select your branch
                      </option>
                      {BRANCHES.map((branch) => (
                        <option key={branch} value={branch}>
                          {branch}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* ID Photo Upload */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest pl-1">
                      Military or Veteran ID Photo
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      className="hidden"
                      onChange={async (e) => {
                        setFileError(null);
                        const file = e.target.files?.[0];
                        if (!file) return;

                        if (file.type === "application/pdf") {
                          if (file.size > MAX_UPLOAD_BYTES) {
                            setFileError("PDF must be under 3.5 MB.");
                            return;
                          }
                          setSelectedFile(file);
                          return;
                        }

                        if (!file.type.startsWith("image/")) {
                          setFileError("Please upload a JPG, PNG, WEBP, or PDF file.");
                          return;
                        }

                        try {
                          const compressed = await compressImage(file);
                          if (compressed.size > MAX_UPLOAD_BYTES) {
                            setFileError("Image is too large even after compression. Please choose a smaller file.");
                            return;
                          }
                          setSelectedFile(compressed);
                        } catch {
                          setFileError("Could not process this image. Try another file or format.");
                        }
                      }}
                    />

                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-white/10 hover:border-[#0B0F0E]/40 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors bg-[#121917] hover:bg-white"
                    >
                      <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-white mb-2">
                        <Upload className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-white">
                        {selectedFile ? selectedFile.name : "Click to upload ID photo"}
                      </span>
                      <span className="text-[10px] text-[#94A3B8] mt-0.5">
                        {selectedFile
                          ? `${(selectedFile.size / 1024).toFixed(0)} KB · Ready to submit`
                          : "JPG, PNG, or PDF under 3.5 MB"}
                      </span>
                    </div>

                    {fileError && (
                      <span className="text-red-500 text-xs pl-1">{fileError}</span>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    disabled={isPending}
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#0B0F0E] hover:bg-[#0B0F0E] text-white font-semibold text-sm tracking-wide transition-colors mt-2 shadow-sm disabled:opacity-50"
                  >
                    {isPending ? "Submitting…" : "Submit Verification"}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
