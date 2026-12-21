import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";

export const metadata = {
  title: "404 — Page Not Found | True Science Lab",
  description:
    "The requested page or research protocol could not be located in the True Science Lab archive.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D1F30] text-trl-black flex flex-col selection:bg-trl-teal/30 selection:text-trl-black">
      {/* Light Page Canvas matching True Science Lab site theme */}
      <main className="flex-1 trl-wash-page -mt-[68px] sm:-mt-[84px] pt-[108px] sm:pt-[148px] pb-0 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1140px] mx-auto">
          {/* =============================================================== */}
          {/* 1. HERO 404 WHITE CARD (matching reference split layout)        */}
          {/* =============================================================== */}
          <section className="rounded-[28px] sm:rounded-[34px] bg-white border border-trl-black/[0.06] shadow-[0_24px_60px_-28px_rgba(10,25,48,0.12)] px-6 sm:px-14 lg:px-20 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Bold Dual-Tone 404 Display */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div
                  aria-label="404"
                  className="font-sans font-bold tracking-[-0.04em] leading-none text-[112px] sm:text-[156px] lg:text-[184px] select-none flex items-center"
                >
                  <span className="text-trl-navy">4</span>
                  <span className="text-trl-teal">0</span>
                  <span className="text-trl-navy">4</span>
                </div>
              </div>

              {/* Right: Heading, Subtitle & Back to Homepage CTA */}
              <div className="lg:col-span-6 text-center lg:text-left space-y-4">
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[48px] font-normal tracking-[-0.03em] leading-[1.08] text-trl-black">
                  Ooops! Page
                  <br />
                  not found...
                </h1>
                <p className="text-[14.5px] sm:text-[15.5px] text-trl-muted max-w-md mx-auto lg:mx-0 leading-[1.65]">
                  The requested research page or compound record could not be located. Return to our
                  homepage or search our catalog below.
                </p>
                <div className="pt-2">
                  <Link
                    href="/"
                    className="trl-pill inline-flex items-center justify-center rounded-full bg-trl-navy hover:bg-trl-black text-white text-xs sm:text-[13.5px] font-semibold px-7 py-3.5 shadow-sm transition-all"
                  >
                    Back to homepage
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* =============================================================== */}
          {/* 2. DUAL PROMO CARDS OVERLAPPING THE DARK FOOTER                 */}
          {/* =============================================================== */}
          <section className="relative z-20 mt-10 sm:mt-14 -mb-16 sm:-mb-20 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Left Card: Deep Navy / Ocean-Teal Surface */}
            <div className="trl-night-surface rounded-[24px] sm:rounded-[28px] p-7 sm:p-10 text-white flex flex-col justify-between gap-6 shadow-[0_24px_48px_-20px_rgba(10,25,48,0.45)]">
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-[32px] font-normal tracking-[-0.02em] leading-[1.12]">
                  Explore verified
                  <br />
                  research vials now!
                </h2>
                <p className="text-xs sm:text-[13.5px] text-white/70 max-w-sm leading-relaxed">
                  Browse lyophilized peptides backed by third-party RP-HPLC and ESI-MS purity
                  reports.
                </p>
              </div>
              <div>
                <Link
                  href="/shop"
                  className="trl-pill inline-flex items-center justify-center rounded-full bg-white hover:bg-trl-tealSoft text-trl-navy text-xs sm:text-[13px] font-semibold px-6 py-3 shadow-sm transition-colors"
                >
                  Browse catalog
                </Link>
              </div>
            </div>

            {/* Right Card: Soft Teal Surface with Compound Search Pill */}
            <div className="rounded-[24px] sm:rounded-[28px] bg-[#D7F5EE] border border-trl-teal/25 p-7 sm:p-10 text-trl-navy flex flex-col justify-between gap-6 shadow-[0_24px_48px_-20px_rgba(10,25,48,0.2)]">
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-[32px] font-normal tracking-[-0.02em] leading-[1.12] text-trl-black">
                  Search our compound library
                </h2>
                <p className="text-xs sm:text-[13.5px] text-trl-navy/75 max-w-md leading-relaxed">
                  Look up lyophilized vials, batch COAs, or jump straight to our peptide calculator.
                </p>
              </div>

              <form
                action="/shop"
                method="GET"
                className="flex items-center bg-white rounded-full p-1.5 pl-4 sm:pl-5 shadow-sm border border-trl-black/[0.06]"
              >
                <input
                  type="text"
                  name="q"
                  placeholder="Search compound (e.g. Retatrutide)"
                  aria-label="Search research compounds"
                  className="flex-1 min-w-0 bg-transparent text-xs sm:text-[13px] text-trl-black placeholder:text-trl-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="trl-pill shrink-0 inline-flex items-center gap-1.5 rounded-full bg-trl-navy hover:bg-trl-black text-white text-xs sm:text-[13px] font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                >
                  <span>Search</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </section>
        </div>
      </main>

      {/* Extra top padding inside dark footer wrapper so the overlapping cards sit cleanly */}
      <div className="bg-[#0D1F30] pt-24 sm:pt-28">
        <Footer />
      </div>
    </div>
  );
}
