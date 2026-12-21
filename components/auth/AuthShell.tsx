"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

interface AuthShellProps {
  mode?: "signin" | "signup" | "recovery";
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  footerText?: string;
  footerLinkText?: string;
  footerLinkHref?: string;
  showcaseImage?: string;
  showcaseTitle?: React.ReactNode;
  showcaseSubtitle?: string;
  children: React.ReactNode;
}

export default function AuthShell({
  mode = "signin",
  title,
  subtitle,
  footerText,
  footerLinkText,
  footerLinkHref,
  showcaseImage = "/assets/auth-forgot-password-showcase.png",
  children,
}: AuthShellProps) {
  const isTabbed = mode === "signin" || mode === "signup";
  const isSignIn = mode === "signin";

  return (
    <main className="relative min-h-[calc(100vh+68px)] sm:min-h-[calc(100vh+84px)] w-full flex items-center justify-center md:justify-end -mt-[68px] sm:-mt-[84px] pt-[90px] sm:pt-[106px] px-4 sm:px-6 md:px-10 lg:px-14 xl:pr-24 2xl:pr-32 pb-4 sm:pb-6 md:pb-10 lg:pb-14 overflow-hidden select-none bg-trl-black font-sans">
      {/* FULLSCREEN BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Image
          src={showcaseImage}
          alt="True Science Lab Precision Peptides"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center pointer-events-none blur-[1.5px] scale-[1.015] opacity-50"
        />
        <div className="absolute inset-0 bg-trl-black/55 pointer-events-none" />
        <div className="hidden md:block absolute inset-y-0 right-0 w-[45%] bg-gradient-to-l from-trl-black/80 via-trl-black/35 to-transparent pointer-events-none" />
      </div>

      {/* Back to Home Button */}
      <div className="absolute top-[84px] sm:top-[108px] left-4 sm:left-6 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-trl-teal border border-white/10 text-xs font-bold uppercase tracking-wider text-trl-black transition-all shadow-md group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to site</span>
        </Link>
      </div>

      {/* FLOATING FROSTED CARD */}
      <div className="relative z-20 w-full max-w-[420px] rounded-xl bg-trl-black/90 backdrop-blur-xl border border-white/15 shadow-[0_30px_80px_rgba(7,20,43,0.7)] p-6 sm:p-9 text-white">

        {/* Top Center: True Science Lab Logo */}
        <div className="flex justify-center mb-6">
          <Link
            href="/"
            aria-label="True Science Lab — Home"
            className="w-12 h-12 rounded-lg bg-black border border-white/20 flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95 group overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/brand/tsl-logo-mark.png"
              alt="True Science Lab"
              className="w-full h-full object-contain"
            />
          </Link>
        </div>

        {/* Tab Switcher: "Sign In" | "Sign Up" */}
        {isTabbed ? (
          <div className="grid grid-cols-2 border-b border-white/10 mb-6 text-center text-sm font-medium">
            <Link
              href="/login"
              className={`pb-3 relative transition-colors ${
                isSignIn
                  ? "text-white font-semibold"
                  : "text-white/45 hover:text-white/80"
              }`}
            >
              <span>Sign In</span>
              {isSignIn && (
                <span className="absolute bottom-0 inset-x-3 h-[2px] bg-white rounded-full" />
              )}
            </Link>
            <Link
              href="/register"
              className={`pb-3 relative transition-colors ${
                !isSignIn
                  ? "text-white font-semibold"
                  : "text-white/45 hover:text-white/80"
              }`}
            >
              <span>Sign Up</span>
              {!isSignIn && (
                <span className="absolute bottom-0 inset-x-3 h-[2px] bg-white rounded-full" />
              )}
            </Link>
          </div>
        ) : (
          <div className="text-center mb-6">
            {title && (
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1.5">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Form Body */}
        {children}

        {/* Footer Prompt */}
        {footerText && footerLinkHref && footerLinkText && (
          <div className="mt-6 pt-2 text-center text-xs text-white/50">
            <span>{footerText}</span>{" "}
            <Link
              href={footerLinkHref}
              className="font-semibold text-white hover:underline transition-colors"
            >
              {footerLinkText}
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
