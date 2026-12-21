"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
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
    <main className="relative min-h-screen w-full bg-white font-sans flex items-center justify-center pt-3 sm:pt-6 lg:pt-10 px-3 sm:px-6 lg:px-10 pb-28 md:pb-10 lg:pb-10 overflow-hidden">
      {/* Top-Left Return Link */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-8 z-30">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white border border-trl-black/10 text-[11px] font-ui font-semibold uppercase tracking-[0.12em] text-trl-black transition-all shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to site</span>
        </Link>
      </div>

      <div className="relative z-20 w-full max-w-[1040px] min-h-[600px] rounded-[28px] overflow-hidden bg-white shadow-[0_32px_90px_-20px_rgba(10,25,48,0.18)] border border-trl-black/[0.06] grid lg:grid-cols-2">
        {/* ============================================================= */}
        {/* LEFT: Form Panel                                              */}
        {/* ============================================================= */}
        <div className="relative z-20 flex items-center justify-center p-7 sm:p-10 lg:p-12 order-2 lg:order-1">
          <div className="w-full max-w-[330px]">
            <div className="flex flex-col items-center mb-7">
              <Link href="/" aria-label="True Science Lab — Home" className="mb-4">
                <TSLLogo showText={false} />
              </Link>
              <p className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.2em] text-trl-tealDark mb-1.5">
                Researcher Access
              </p>
              <h1 className="font-display text-[28px] sm:text-[30px] font-normal tracking-[-0.02em] text-trl-black">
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
                  className="block text-[11px] font-ui font-medium uppercase tracking-[0.08em] text-trl-muted mb-1.5 ml-3.5"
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
                  className="w-full h-11 px-5 rounded-full border border-trl-black/[0.12] bg-[#F6F8FC] focus:border-trl-tealDark focus:ring-2 focus:ring-trl-tealDark/15 text-sm text-trl-black placeholder:text-trl-muted/65 focus:outline-none transition-all"
                />
              </div>

              {/* Pill Password Input */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-[11px] font-ui font-medium uppercase tracking-[0.08em] text-trl-muted mb-1.5 ml-3.5"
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
                    className="w-full h-11 pl-5 pr-11 rounded-full border border-trl-black/[0.12] bg-[#F6F8FC] focus:border-trl-tealDark focus:ring-2 focus:ring-trl-tealDark/15 text-sm text-trl-black placeholder:text-trl-muted/65 focus:outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-trl-muted hover:text-trl-black transition-colors cursor-pointer"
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
                className="trl-pill w-full h-11 mt-2 rounded-full bg-trl-black hover:bg-trl-navy active:scale-[0.99] disabled:opacity-60 text-white font-semibold text-xs sm:text-[13px] tracking-wide transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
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
              <div className="w-full border-t border-trl-black/[0.08]" />
              <span className="px-3 text-[11px] text-trl-muted whitespace-nowrap bg-transparent">
                or log in with
              </span>
              <div className="w-full border-t border-trl-black/[0.08]" />
            </div>

            {/* Centered Social Icon Tile */}
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() => signIn("google", { callbackUrl: "/account" })}
                aria-label="Continue with Google"
                title="Continue with Google"
                className="w-11 h-11 rounded-xl border border-trl-black/[0.1] bg-white hover:border-trl-black shadow-xs flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
              >
                <GoogleIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Recovery & Sign Up Links */}
            <div className="mt-5 text-center space-y-1.5">
              <div>
                <Link
                  href="/forgot-password"
                  className="text-[11px] font-medium text-trl-tealDark hover:underline"
                >
                  Forgot login or password?
                </Link>
              </div>
              <p className="text-[11px] text-trl-muted">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-trl-black hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================= */}
        {/* RIGHT: Dark Showcase Panel — Hand Pressing Vial Up Into View   */}
        {/* ============================================================= */}
        <div
          className="relative order-1 lg:order-2 min-h-[340px] sm:min-h-[360px] lg:min-h-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at bottom right, #3A8D94 0%, #1A4B5A 48%, #0D1F30 100%)",
          }}
        >
          {/* Ambient Teal Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[70%] aspect-square rounded-full bg-trl-teal/20 blur-[90px]"
          />

          {/* Headline over the showcase */}
          <div className="relative z-10 pt-6 sm:pt-9 lg:pt-10 px-6 sm:px-8 lg:px-10 text-center lg:text-left">
            <span className="font-ui inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold uppercase tracking-[0.18em] text-trl-teal mb-2.5 sm:mb-3">
              Research Use Only
            </span>
            <h2 className="font-display text-[20px] sm:text-2xl lg:text-[26px] font-normal leading-[1.25] text-white max-w-[220px] sm:max-w-xs mx-auto lg:mx-0">
              Lab-verified peptides,
              <br className="hidden lg:block" /> one login away.
            </h2>
          </div>

          {/* Hand Holding Vial — Rises Up From Below On Page Load */}
          <motion.div
            initial={{ y: "55%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="pointer-events-none absolute inset-x-0 bottom-0 lg:top-[42%] flex items-end justify-center"
          >
            <div className="relative w-[40%] sm:w-[44%] lg:w-[52%] max-w-[300px] aspect-[1103/1426] drop-shadow-[0_30px_50px_rgba(0,0,0,0.45)]">
              <Image
                src="/assets/brand/tsl-hand-vial-login.png"
                alt="Hand holding a True Science Lab research peptide vial"
                fill
                priority
                sizes="(max-width: 1024px) 60vw, 300px"
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
