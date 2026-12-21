"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import TSLLogo from "@/components/icons/TSLLogo";

function GoogleIcon({ className = "w-4 h-4" }: { className?: string }) {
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

const TRUST_HIGHLIGHTS = [
  "≥99% RP-HPLC verified purity",
  "Lot-matched Certificates of Analysis",
  "Climate-controlled US dispatch",
];

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptsMarketing, setAcceptsMarketing] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          firstName,
          lastName,
          acceptsMarketing,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data?.error || "Unable to create account. Please try again.");
        setIsSubmitting(false);
        return;
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        router.push("/login");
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
    <main className="relative min-h-screen w-full trl-wash-band font-sans flex items-center justify-center p-4 sm:p-8 md:p-10 pb-28 sm:pb-28 md:pb-10 overflow-x-clip">
      {/* Top-Left Return Link */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-8 z-30">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 hover:bg-white border border-trl-black/10 text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-black transition-all shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to site</span>
        </Link>
      </div>

      {/* ===================================================================== */}
      {/* SPLIT TSL STUDIO SIGNUP CARD                                          */}
      {/* ===================================================================== */}
      <div className="relative z-20 w-full max-w-[980px] rounded-[30px] overflow-hidden bg-white border border-trl-black/[0.07] shadow-[0_32px_90px_-24px_rgba(10,25,48,0.2)] grid grid-cols-1 md:grid-cols-12 mt-12 md:mt-0">
        {/* LEFT: Ocean-Teal to Midnight-Navy Showcase Panel */}
        <div className="md:col-span-5 relative p-7 sm:p-9 bg-[radial-gradient(ellipse_at_bottom_right,_#3A8D94_0%,_#1A4B5A_48%,_#0D1F30_100%)] text-white flex flex-col justify-between gap-6 overflow-hidden">
          {/* Gloved-Hand Research Vial Photo — middle-right, mostly visible with only a slight edge bleed */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-6 sm:-right-8 w-[220px] sm:w-[280px] aspect-[1122/1402] z-0 pointer-events-none">
            <Image
              src="/assets/brand/register-gloved-hand-vial.png"
              alt="Gloved hand holding a True Science Lab research peptide vial"
              fill
              priority
              sizes="300px"
              className="object-contain"
            />
          </div>

          {/* Top Brand Header */}
          <div className="relative z-10 space-y-4">
            <Link href="/" aria-label="True Science Lab — Home" className="inline-block">
              <TSLLogo variant="light" />
            </Link>

            <div className="pt-2">
              <span className="font-ui inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold uppercase tracking-[0.16em] text-trl-teal">
                <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
                Researcher Access · RUO
              </span>
            </div>
          </div>

          {/* Trust Highlights */}
          <div className="relative z-10 w-[72%] sm:w-[62%] rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-2 text-left mt-auto">
            {TRUST_HIGHLIGHTS.map((item) => (
              <div key={item} className="flex items-center gap-2 text-[11.5px] text-white/90">
                <CheckCircle2 className="w-3.5 h-3.5 text-trl-teal shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Bottom Compliance Footer */}
          <div className="relative z-10 flex items-center gap-2 text-[10.5px] text-white/65 pt-2 border-t border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-trl-teal shrink-0" />
            <span>For in-vitro laboratory research use only.</span>
          </div>
        </div>

        {/* RIGHT: Crisp White Signup Form Panel */}
        <div className="md:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-[400px] w-full mx-auto">
            <div className="mb-6 space-y-1.5">
              <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-trl-tealDark">
                Laboratory Account
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-trl-black">
                Create your account
              </h1>
              <p className="text-xs sm:text-[13px] text-trl-muted">
                Access saved compounds, order manifests, and lot-matched COAs.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                  <span>{error}</span>
                </div>
              )}

              {/* First & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="firstName"
                    className="font-ui block text-[11px] font-semibold text-trl-black/75 mb-1.5 ml-3"
                  >
                    First name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First"
                    className="w-full h-11 px-4 rounded-full border border-trl-black/10 bg-[#F6F8FC] focus:bg-white focus:border-trl-tealDark text-sm text-trl-black placeholder:text-trl-muted/60 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="font-ui block text-[11px] font-semibold text-trl-black/75 mb-1.5 ml-3"
                  >
                    Last name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    required
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last"
                    className="w-full h-11 px-4 rounded-full border border-trl-black/10 bg-[#F6F8FC] focus:bg-white focus:border-trl-tealDark text-sm text-trl-black placeholder:text-trl-muted/60 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="font-ui block text-[11px] font-semibold text-trl-black/75 mb-1.5 ml-3"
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
                  className="w-full h-11 px-5 rounded-full border border-trl-black/10 bg-[#F6F8FC] focus:bg-white focus:border-trl-tealDark text-sm text-trl-black placeholder:text-trl-muted/60 focus:outline-none transition-colors"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="font-ui block text-[11px] font-semibold text-trl-black/75 mb-1.5 ml-3"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-11 pl-5 pr-11 rounded-full border border-trl-black/10 bg-[#F6F8FC] focus:bg-white focus:border-trl-tealDark text-sm text-trl-black placeholder:text-trl-muted/60 focus:outline-none transition-colors"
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

              {/* Research Updates Checkbox */}
              <label className="flex items-start gap-2.5 px-1 pt-0.5 text-xs text-trl-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptsMarketing}
                  onChange={(e) => setAcceptsMarketing(e.target.checked)}
                  className="mt-0.5 w-3.5 h-3.5 rounded border-trl-black/20 accent-trl-tealDark cursor-pointer"
                />
                <span className="leading-snug">
                  Receive new lot releases &amp; COA filing updates.
                </span>
              </label>

              {/* Primary Create Account Pill */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="trl-pill w-full h-11 mt-1 rounded-full bg-trl-black hover:bg-trl-navy disabled:opacity-60 text-white font-semibold text-xs sm:text-[13px] tracking-wide shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  "Create account"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-5">
              <div className="w-full border-t border-trl-black/[0.08]" />
              <span className="px-3 text-[11px] text-trl-muted whitespace-nowrap bg-white">
                or continue with
              </span>
              <div className="w-full border-t border-trl-black/[0.08]" />
            </div>

            {/* Full-Width Pill Google Button */}
            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/account" })}
              className="trl-pill w-full h-11 rounded-full border border-trl-black/12 bg-white hover:bg-[#F6F8FC] text-trl-black text-xs sm:text-[13px] font-semibold flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <GoogleIcon className="w-4 h-4" />
              <span>Continue with Google</span>
            </button>

            {/* Sign In Link */}
            <div className="mt-5 text-center">
              <p className="text-xs text-trl-muted">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-trl-tealDark hover:underline">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
