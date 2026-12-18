"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import TSLLogo from "@/components/icons/TSLLogo";

function GoogleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v2.98h3.89c2.28-2.1 3.53-5.2 3.53-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.92l-3.89-2.98c-1.08.72-2.45 1.15-4.04 1.15-3.11 0-5.74-2.1-6.68-4.92H1.3v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.32 14.33A7.2 7.2 0 0 1 4.9 12c0-.81.14-1.6.4-2.33V6.58H1.3A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.3 5.42l4.02-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.3 6.58l4.02 3.09c.94-2.82 3.57-4.92 6.68-4.92z"
      />
    </svg>
  );
}

/**
 * Multi-layered organic paper-cut wave SVG separating the white form panel
 * from the True Science Lab frosted peptide vial & DNA showcase artwork.
 */
function PaperCutWaveOverlay() {
  return (
    <svg
      viewBox="0 0 520 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    >
      <defs>
        <filter id="paperShadow1" x="-20%" y="-10%" width="140%" height="120%">
          <feDropShadow dx="4" dy="4" stdDeviation="7" floodColor="#0F1F18" floodOpacity="0.32" />
        </filter>
        <filter id="paperShadow2" x="-20%" y="-10%" width="140%" height="120%">
          <feDropShadow dx="3" dy="3" stdDeviation="5" floodColor="#0F1F18" floodOpacity="0.22" />
        </filter>
        <filter id="paperShadow3" x="-20%" y="-10%" width="140%" height="120%">
          <feDropShadow dx="2" dy="2" stdDeviation="4" floodColor="#0F1F18" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Deepest Cut Layer */}
      <path
        d="M 0 0 L 312 0 C 292 65, 315 115, 282 165 C 248 215, 250 265, 276 315 C 302 365, 255 415, 268 470 C 280 520, 240 562, 200 600 L 0 600 Z"
        fill="#CFD6D2"
        filter="url(#paperShadow1)"
      />

      {/* Mid Cut Layer */}
      <path
        d="M 0 0 L 296 0 C 278 65, 300 115, 268 164 C 236 213, 238 263, 262 312 C 288 362, 242 412, 254 468 C 266 518, 224 562, 184 600 L 0 600 Z"
        fill="#E9ECEA"
        filter="url(#paperShadow2)"
      />

      {/* Top Crisp White Paper Layer */}
      <path
        d="M 0 0 L 280 0 C 264 68, 285 114, 254 162 C 224 210, 226 260, 250 310 C 274 360, 228 410, 240 466 C 252 516, 210 560, 170 600 L 0 600 Z"
        fill="#FFFFFF"
        filter="url(#paperShadow3)"
      />

      {/* Bottom-Right Subtle Paper Corner Tuck */}
      <path
        d="M 520 380 C 482 388, 444 375, 418 415 C 392 455, 428 498, 396 540 C 370 572, 336 588, 308 600 L 520 600 Z"
        fill="#E9ECEA"
        filter="url(#paperShadow2)"
      />
      <path
        d="M 520 396 C 486 404, 450 392, 428 430 C 406 468, 438 508, 408 548 C 384 578, 352 590, 326 600 L 520 600 Z"
        fill="#FFFFFF"
        filter="url(#paperShadow3)"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
        setIsSubmitting(false);
        return;
      }

      router.push("/account");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-[#EEF2EF] font-sans flex items-center justify-center p-4 sm:p-8 md:p-12 overflow-hidden select-none">
      {/* Subtle Ambient Blurred True Science Lab Vial Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <Image
          src="/assets/brand/trl-retatrutide-vial.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20 blur-2xl scale-110"
        />
        <div className="absolute inset-0 bg-[#F1F5F9]/75" />
      </div>

      {/* Top-Left Return Link */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-8 z-30">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white border border-[#D4D8D5] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B0F0E] transition-all shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to site</span>
        </Link>
      </div>

      {/* ===================================================================== */}
      {/* FLOATING PAPER-CUT CARD                                               */}
      {/* ===================================================================== */}
      <div className="relative z-20 w-full max-w-[960px] min-h-[580px] rounded-[28px] overflow-hidden bg-white shadow-[0_32px_90px_-20px_rgba(24,40,32,0.22)] flex items-center justify-center md:justify-start">
        {/* Right-Side / Full-Card True Science Lab Branded Vials Showcase */}
        <div className="absolute inset-0 md:left-[42%] z-0 bg-[#0B0F0E]">
          <Image
            src="/assets/brand/trl-retatrutide-vial.png"
            alt="True Science Lab Branded Peptide Vials & Molecular Helix"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 680px"
            className="object-cover object-center blur-[1px] scale-[1.02]"
          />
          <div className="absolute inset-0 bg-[#0B0F0E]/10" />
        </div>

        {/* Desktop Multi-Layered Paper-Cut Wave Divider */}
        <div className="hidden md:block absolute inset-0 pointer-events-none z-10">
          <PaperCutWaveOverlay />
        </div>

        {/* Form Container (Left Half on Desktop, Frosted Floating Card on Mobile) */}
        <div className="relative z-20 w-full max-w-[330px] mx-4 my-8 md:my-0 md:mx-0 md:ml-10 lg:ml-12 bg-white/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-none rounded-[24px] md:rounded-none p-7 sm:p-8 md:p-4 shadow-xl md:shadow-none">
          <div className="flex flex-col items-center mb-6">
            <Link href="/" aria-label="True Science Lab — Home" className="mb-3">
              <TSLLogo showText={false} />
            </Link>
            <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1E2B24]">
              Log in
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                <span>{error}</span>
              </div>
            )}

            {/* Pill Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-[11px] font-medium text-[#5A6B62] mb-1.5 ml-3.5"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="researcher@institution.edu"
                className="w-full h-11 px-5 rounded-full border border-[#D4D8D5] bg-white/95 focus:border-[#0B0F0E] focus:ring-2 focus:ring-[#0B0F0E]/15 text-sm text-[#1E2B24] placeholder:text-[#9CA3AF] focus:outline-none transition-all"
              />
            </div>

            {/* Pill Password Input */}
            <div>
              <label
                htmlFor="password"
                className="block text-[11px] font-medium text-[#5A6B62] mb-1.5 ml-3.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 pl-5 pr-11 rounded-full border border-[#D4D8D5] bg-white/95 focus:border-[#0B0F0E] focus:ring-2 focus:ring-[#0B0F0E]/15 text-sm text-[#1E2B24] placeholder:text-[#9CA3AF] focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#717B75] hover:text-[#1E2B24] transition-colors cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Primary Pill Log In Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 mt-2 rounded-full bg-[#0B0F0E] hover:bg-[#0B0F0E] active:scale-[0.99] disabled:opacity-60 text-white font-semibold text-xs sm:text-[13px] tracking-wide transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                "Log in"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-5">
            <div className="w-full border-t border-[#D4D8D5]" />
            <span className="px-3 text-[11px] text-[#717B75] whitespace-nowrap bg-transparent">
              or log in with
            </span>
            <div className="w-full border-t border-[#D4D8D5]" />
          </div>

          {/* Centered Social Icon Tile */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/account" })}
              aria-label="Continue with Google"
              title="Continue with Google"
              className="w-11 h-11 rounded-xl border border-[#E2E6E3] bg-white hover:border-[#0B0F0E] shadow-xs flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
            >
              <GoogleIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Recovery & Sign Up Links */}
          <div className="mt-5 text-center space-y-1.5">
            <div>
              <Link
                href="/forgot-password"
                className="text-[11px] font-medium text-[#2EE6B8] hover:underline"
              >
                Forgot login or password?
              </Link>
            </div>
            <p className="text-[11px] text-[#717B75]">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#0B0F0E] hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
