import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator, FlaskConical, Home, MessageSquare } from "lucide-react";
import Footer from "@/components/Footer";

export const metadata = {
  title: "404 — Page Not Found | True Science Lab",
  description:
    "The requested page or research protocol could not be located in the True Science Lab archive.",
  robots: { index: false, follow: false },
};

const QUICK_LINKS = [
  {
    href: "/shop",
    label: "Peptide Catalog",
    desc: "Browse lyophilized research compounds",
    icon: FlaskConical,
  },
  {
    href: "/peptide-calculator",
    label: "Peptide Calculator",
    desc: "Compute reconstitution & concentration",
    icon: Calculator,
  },
  {
    href: "/contact-us",
    label: "Lab Support",
    desc: "Reach our analytical team directly",
    icon: MessageSquare,
  },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D1F30] text-white flex flex-col selection:bg-trl-teal/30 selection:text-white">
      {/* Ocean-Teal Studio Hero Band matching True Science Lab identity */}
      <main className="flex-1 relative -mt-[86px] sm:-mt-[96px] pt-[126px] sm:pt-[148px] pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_bottom_right,_#3A8D94_0%,_#1A4B5A_48%,_#0D1F30_100%)] overflow-hidden flex items-center">
        {/* Subtle Architectural Grid Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 max-w-7xl mx-auto px-6 grid grid-cols-4"
        >
          <div className="border-r border-white/[0.04] h-full" />
          <div className="border-r border-white/[0.04] h-full" />
          <div className="border-r border-white/[0.04] h-full" />
          <div className="h-full" />
        </div>

        {/* Ambient Teal Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[12%] w-[420px] h-[420px] rounded-full bg-trl-teal/15 blur-[120px]"
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy, Actions & Quick Navigation */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-semibold uppercase tracking-[0.16em] text-trl-teal">
              <span className="w-1.5 h-1.5 rounded-full bg-trl-teal animate-pulse" />
              Error 404 · Route Not Found
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-normal tracking-[-0.03em] leading-[1.04] text-white">
                This protocol isn&apos;t in our archive.
              </h1>
              <p className="text-[15px] sm:text-base text-white/75 max-w-xl mx-auto lg:mx-0 leading-[1.65]">
                The page or compound record you requested doesn&apos;t exist, was retired, or has
                moved to a new endpoint. Use the links below to return to active research tools.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-trl-teal hover:bg-[#52f0c8] text-trl-black text-xs sm:text-[13px] font-semibold px-7 py-3.5 shadow-lg shadow-trl-teal/15 transition-all cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Return to Home</span>
              </Link>
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 hover:bg-white/15 text-white text-xs sm:text-[13px] font-medium px-7 py-3.5 transition-colors cursor-pointer group"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Quick Research Shortcuts */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              {QUICK_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 hover:border-trl-teal/40 backdrop-blur-md p-4 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="w-8 h-8 rounded-lg bg-trl-teal/15 border border-trl-teal/25 flex items-center justify-center text-trl-teal">
                        <Icon className="w-4 h-4" />
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-white/40 group-hover:text-trl-teal group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="text-xs font-semibold text-white">{item.label}</div>
                    <div className="text-[11px] text-white/60 mt-0.5 leading-snug">{item.desc}</div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Column: Glass Diagnostic Card + Vial Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[380px] rounded-3xl bg-white/[0.08] backdrop-blur-xl border border-white/20 p-6 sm:p-7 shadow-2xl overflow-hidden">
              {/* Subtle 404 Watermark Inside Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-4 right-4 font-display text-[110px] font-normal leading-none text-white/[0.06] tracking-tighter"
              >
                404
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/75">
                  Endpoint Diagnostic
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[10px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                  HTTP 404
                </span>
              </div>

              <div className="relative z-10 my-5 flex items-center justify-center">
                <div className="relative w-[124px] sm:w-[140px] aspect-[466/940] -rotate-[8deg] drop-shadow-[0_20px_32px_rgba(0,0,0,0.45)]">
                  <Image
                    src="/assets/brand/tsl-hero-vial-cutout-v2.png"
                    alt="True Science Lab Research Vial"
                    fill
                    sizes="140px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="relative z-10 space-y-2 pt-4 border-t border-white/15 text-xs text-white/80">
                <div className="flex items-center justify-between">
                  <span>Route Status</span>
                  <span className="font-semibold text-amber-200">Unresolved</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Catalog &amp; COA Archive</span>
                  <span className="font-semibold text-trl-teal">Operational</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
