"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, Lock, Mail, PackageCheck, ShieldCheck } from "lucide-react";
import TSLLogo from "@/components/icons/TSLLogo";

interface FooterProps {
  giantText?: string;
  brandTitle?: string;
  scrollReveal?: boolean;
  bridgeTitle?: React.ReactNode;
  bridgeSubtitle?: string;
}

const PAYMENT_METHODS = [
  {
    name: "Visa",
    svg: (
      <svg viewBox="0 0 36 12" className="h-2.5 w-auto fill-current" aria-hidden="true">
        <path d="M14.7 11.6L16.8.4h3.4l-2.1 11.2h-3.4zm15.2-11c-.7-.3-1.7-.5-3-.5-3.3 0-5.7 1.7-5.7 4.2 0 1.8 1.7 2.8 3 3.4 1.3.6 1.8 1 1.8 1.6 0 .8-1 1.2-2 1.2-1.3 0-2-.2-3.1-.7l-.4-.2-.5 2.8c.8.3 2.2.6 3.7.6 3.5 0 5.8-1.7 5.8-4.3 0-1.4-.9-2.5-2.8-3.4-1.2-.6-1.9-1-1.9-1.6 0-.5.6-1.1 1.9-1.1 1.1 0 1.9.2 2.5.5l.3.1.4-2.6zm8.3-.2h-2.6c-.8 0-1.4.2-1.8 1l-5 10.2h3.5l.7-1.9h4.3l.4 1.9H41L38.2.4zm-4.1 7.2l1.8-4.7 1 4.7h-2.8zM11.7.4L8.4 8l-.4-1.8C7.4 4.1 5.5 1.9 3.4.8l3 10.8H10L15.3.4h-3.6z" />
        <path d="M5.4.4H.1L0 .7c4.2 1 6.9 3.5 8 6.4L6.9 1.4C6.7.7 6.1.4 5.4.4z" opacity=".6" />
      </svg>
    ),
  },
  {
    name: "Mastercard",
    svg: (
      <svg viewBox="0 0 28 18" className="h-3.5 w-auto" aria-hidden="true">
        <circle cx="10.5" cy="9" r="7" fill="currentColor" opacity=".82" />
        <circle cx="17.5" cy="9" r="7" fill="currentColor" opacity=".52" />
      </svg>
    ),
  },
  {
    name: "Amex",
    svg: (
      <span className="font-ui text-[9px] font-bold tracking-[0.06em] uppercase leading-none">
        AMEX
      </span>
    ),
  },
  {
    name: "Apple Pay",
    svg: (
      <span className="font-ui text-[9.5px] font-semibold tracking-[-0.01em] leading-none">
        Apple Pay
      </span>
    ),
  },
  {
    name: "Google Pay",
    svg: (
      <span className="font-ui text-[9.5px] font-semibold tracking-[-0.01em] leading-none">
        G Pay
      </span>
    ),
  },
];

export default function Footer(_props: FooterProps = {}) {
  return (
    <footer
      id="footer"
      className="relative trl-night-surface text-white pt-16 pb-24 md:pb-10 border-t border-white/10"
    >
      <div className="relative z-10 max-w-[1392px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 lg:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <TSLLogo variant="light" />
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed max-w-xs">
              Research-grade peptides independently tested via RP-HPLC and ESI-MS, with lot-matched documentation.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                href="/certificates"
                className="trl-pill inline-flex items-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft text-trl-navy px-5 py-2.5 text-xs font-semibold shadow-sm"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Certificates of analysis</span>
              </Link>
            </div>
            <a
              href="mailto:orders@truesciencelab.com"
              className="inline-flex items-center gap-2 text-xs text-white/65 hover:text-white transition-colors pt-1"
            >
              <Mail className="w-3.5 h-3.5 text-trl-teal" />
              <span>orders@truesciencelab.com</span>
            </a>
          </div>

          {/* Library */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/90">
              Library
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] sm:text-sm text-white/70">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Research compounds
                </Link>
              </li>
              <li>
                <Link href="/certificates" className="hover:text-white transition-colors">
                  Certificates
                </Link>
              </li>
              <li>
                <Link href="/peptide-calculator" className="hover:text-white transition-colors">
                  Peptide Calculator
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Research Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/90">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] sm:text-sm text-white/70">
              <li>
                <Link href="/contact-us" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-white transition-colors">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white transition-colors">
                  Returns and refunds
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white transition-colors">
                  Account &amp; Orders
                </Link>
              </li>
              <li>
                <Link href="/affiliates" className="hover:text-white transition-colors">
                  Affiliate Program
                </Link>
              </li>
              <li>
                <Link href="/military-discount" className="hover:text-white transition-colors">
                  Military Discount
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-2 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/90">
              Legal
            </h3>
            <ul className="mt-3 sm:mt-4 flex flex-wrap gap-x-6 gap-y-2 lg:block lg:space-y-2.5 text-[13px] sm:text-sm text-white/70">
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms of service
                </Link>
              </li>
              <li>
                <Link href="/medical-disclaimer" className="hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Boxed FDA Disclaimer Card */}
        <div className="mt-10 rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <AlertTriangle className="w-4 h-4 text-trl-teal shrink-0" />
            <span>FDA Disclaimer</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-white/60">
            Statements regarding our products have not been evaluated by the U.S. Food and Drug
            Administration. These products are not intended to diagnose, treat, cure, or prevent
            any disease. All products sold on this website are intended strictly for laboratory
            research and are not intended for human or veterinary use. By purchasing from this
            website, you confirm that you are a qualified researcher and will use all products in
            accordance with applicable laws and regulations.
          </p>
        </div>

        {/* Trust Badges + Payment Pills */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-trl-teal" />
              99%+ purity
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PackageCheck className="w-4 h-4 text-trl-teal" />
              Shipment protection
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-trl-teal" />
              SSL secured
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method.name}
                title={method.name}
                aria-label={method.name}
                className="inline-flex items-center justify-center h-7 px-2.5 rounded-md bg-white/[0.08] border border-white/12 text-white/80"
              >
                {method.svg}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-[11px] text-white/45">
          <span>© 2026 True Science Lab. All rights reserved.</span>
          <span>
            Designed by{" "}
            <a
              href="https://www.belkdigital.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/65 hover:text-white underline underline-offset-2 transition-colors"
            >
              Belk Digital
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
