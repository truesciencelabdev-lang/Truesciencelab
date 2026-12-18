"use client";

import React, { useEffect, useRef, useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
  Microscope,
  PackageCheck,
  Plus,
  Minus,
  ShieldCheck,
  Snowflake,
  Truck,
} from "lucide-react";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import type { CategoryCardData } from "@/components/CategoriesSection";
import type { BlogPostCardData } from "@/components/BlogSection";
import ShopProductCard from "@/components/shop/ShopProductCard";
import Footer from "@/components/Footer";
import { DEFAULT_FAQS } from "@/lib/defaultFaqs";
import { submitContactMessage } from "@/app/contact-us/actions";

const playfairHeadingFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-home-display",
});

const interBodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-home-body",
});

interface HomeClientProps {
  products: ShopMockProduct[];
  categories: CategoryCardData[];
  posts: BlogPostCardData[];
}

const RELEASE_CHECKS = [
  { name: "Assay purity", standard: "RP-HPLC" },
  { name: "Mass identity", standard: "ESI-MS / LC-MS" },
  { name: "Cake integrity", standard: "Visual inspection" },
  { name: "Vial sealing", standard: "Borosilicate glass" },
  { name: "Fill accuracy", standard: "Lot verified" },
  { name: "Moisture barrier", standard: "Vacuum crimp" },
  { name: "Batch tracking", standard: "Public COA" },
  { name: "Compliance", standard: "Research use only" },
];

const FULFILLMENT_STEPS = [
  { label: "Lot allocated", detail: "Batch assigned" },
  { label: "Thermal pack", detail: "Insulated mailer" },
  { label: "US dispatch", detail: "Live tracking" },
  { label: "Bench ready", detail: "Arrives sealed" },
];

const FALLBACK_CATEGORIES: CategoryCardData[] = [
  { id: "glp-1", name: "GLP-1 & Metabolic", slug: "glp-1-metabolic-research-compounds", image: "/assets/categories/trl-pathway-01-metabolic.jpg" },
  { id: "healing", name: "Healing & Recovery", slug: "healing-recovery-research-compounds", image: "/assets/categories/trl-pathway-02-healing.jpg" },
  { id: "longevity", name: "Longevity & Cellular", slug: "longevity-anti-aging-research-compounds", image: "/assets/categories/trl-pathway-03-longevity.jpg" },
  { id: "cognitive", name: "Cognitive & Nootropic", slug: "cognitive-nootropic-research-compounds", image: "/assets/categories/trl-pathway-04-cognitive.jpg" },
  { id: "gh", name: "GH Secretagogues", slug: "growth-hormone-secretagogue-research-compounds", image: "/assets/categories/trl-pathway-05-gh.jpg" },
  { id: "supplies", name: "Lab Supplies", slug: "reconstitution-lab-supplies", image: "/assets/categories/trl-pathway-06-supplies.jpg" },
];

const CATEGORY_TILE_STYLES = [
  {
    bg: "bg-[linear-gradient(145deg,#E6FAF3_0%,#D2F2EA_58%,#F3FCFA_100%)]",
    iconColor: "text-emerald-800",
    code: "01",
    subtitle: "Metabolic signaling",
  },
  {
    bg: "bg-[linear-gradient(145deg,#EBF4FD_0%,#D6E8FB_58%,#F5F9FE_100%)]",
    iconColor: "text-sky-900",
    code: "02",
    subtitle: "Tissue signaling",
  },
  {
    bg: "bg-[linear-gradient(145deg,#EFECFD_0%,#DFD9FA_58%,#F8F7FE_100%)]",
    iconColor: "text-indigo-900",
    code: "03",
    subtitle: "Mitochondrial focus",
  },
  {
    bg: "bg-[linear-gradient(145deg,#EEF2F7_0%,#DCE4EE_58%,#F7F9FB_100%)]",
    iconColor: "text-slate-800",
    code: "04",
    subtitle: "Neural pathways",
  },
  {
    bg: "bg-[linear-gradient(145deg,#E7F4F6_0%,#D0E8EC_58%,#F3FAFB_100%)]",
    iconColor: "text-teal-900",
    code: "05",
    subtitle: "Pituitary axis",
  },
  {
    bg: "bg-[linear-gradient(145deg,#F0F2F5_0%,#E0E5EC_58%,#F8F9FB_100%)]",
    iconColor: "text-trl-navy",
    code: "06",
    subtitle: "Diluents & vials",
  },
];

const PATHWAY_IMAGES = [
  "/assets/categories/trl-pathway-01-metabolic.jpg",
  "/assets/categories/trl-pathway-02-healing.jpg",
  "/assets/categories/trl-pathway-03-longevity.jpg",
  "/assets/categories/trl-pathway-04-cognitive.jpg",
  "/assets/categories/trl-pathway-05-gh.jpg",
  "/assets/categories/trl-pathway-06-supplies.jpg",
];

function getPathwayImage(name: string, idx: number): string {
  const n = name.toLowerCase();
  if (n.includes("glp") || n.includes("metabolic")) return PATHWAY_IMAGES[0];
  if (n.includes("heal") || n.includes("recover")) return PATHWAY_IMAGES[1];
  if (n.includes("longev") || n.includes("cell")) return PATHWAY_IMAGES[2];
  if (n.includes("cognit") || n.includes("nootrop") || n.includes("brain")) return PATHWAY_IMAGES[3];
  if (n.includes("gh") || n.includes("growth") || n.includes("secretag")) return PATHWAY_IMAGES[4];
  if (n.includes("suppl") || n.includes("diluent") || n.includes("lab")) return PATHWAY_IMAGES[5];
  return PATHWAY_IMAGES[idx % PATHWAY_IMAGES.length];
}

const HERO_SLIDES = [
  {
    id: "retatrutide",
    image: "/assets/brand/trl-retatrutide-vial.png",
    alt: "True Science Lab Retatrutide 10 MG vial, independently verified purity",
    eyebrow: "PEPTIDE SUPPLY · LOT VERIFIED",
    titleLine1: "Pure research peptides,",
    titleLine2: "batch verified.",
    description:
      "Each vial is third-party analyzed and shipped with a matching Certificate of Analysis. Strictly for laboratory research use.",
    primaryLabel: "Explore Catalog",
    primaryHref: "/shop",
    secondaryLabel: "Lookup COA",
    secondaryHref: "/certificates",
    mobileObjectPos: "object-center",
  },
  {
    id: "molecular-rigor",
    image: "/assets/brand/trl-retatrutide-vial.png",
    alt: "True Science Lab vial under independent HPLC and mass spectrometry analysis",
    eyebrow: "DUAL TESTING · HPLC & LC-MS",
    titleLine1: "Verified purity.",
    titleLine2: "Traceable batches.",
    description:
      "Lyophilized sequences are independently screened to ≥99.0% purity, with full chromatographic PDFs tied to each lot.",
    primaryLabel: "Shop Peptides",
    primaryHref: "/shop",
    secondaryLabel: "Check Lot COA",
    secondaryHref: "/certificates",
    mobileObjectPos: "object-center",
  },
  {
    id: "cold-chain",
    image: "/assets/brand/trl-retatrutide-vial.png",
    alt: "True Science Lab cold-chain sealed research vial",
    eyebrow: "VACUUM SEALED · COLD STORED",
    titleLine1: "Lyophilized vials.",
    titleLine2: "Lab-ready stability.",
    description:
      "Nitrogen-flushed, crimp-sealed research compounds kept under climate control for consistent assay reproducibility.",
    primaryLabel: "View All Vials",
    primaryHref: "/shop",
    secondaryLabel: "Lab Standards",
    secondaryHref: "/certificates",
    mobileObjectPos: "object-center",
  },
] as const;

export default function HomeClient({ products, categories, posts }: HomeClientProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScrollRaw } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScroll = useSpring(heroScrollRaw, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  const vialSlideX = useTransform(heroScroll, [0, 1], ["0vw", "55vw"]);
  const fulfillmentRef = useRef<HTMLElement>(null);
  const { scrollYProgress: fulfillmentScrollRaw } = useScroll({
    target: fulfillmentRef,
    offset: ["start start", "end end"],
  });
  const fulfillmentProgress = useSpring(fulfillmentScrollRaw, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });
  const seg1Scale = useTransform(fulfillmentProgress, [0.06, 0.35], [0, 1]);
  const seg2Scale = useTransform(fulfillmentProgress, [0.35, 0.64], [0, 1]);
  const seg3Scale = useTransform(fulfillmentProgress, [0.64, 0.92], [0, 1]);
  const [activeFulfillmentStep, setActiveFulfillmentStep] = useState(0);

  useMotionValueEvent(fulfillmentProgress, "change", (latest) => {
    if (latest >= 0.9) setActiveFulfillmentStep(3);
    else if (latest >= 0.62) setActiveFulfillmentStep(2);
    else if (latest >= 0.33) setActiveFulfillmentStep(1);
    else setActiveFulfillmentStep(0);
  });

  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroParallax, setHeroParallax] = useState({ mx: 0, my: 0 });

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setHeroParallax({ mx, my });
  };

  const handleHeroPointerLeave = () => {
    setHeroParallax({ mx: 0, my: 0 });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [subState, setSubState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [contactState, setContactState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [contactError, setContactError] = useState("");

  const displayCategories =
    categories && categories.length > 0 ? categories.slice(0, 6) : FALLBACK_CATEGORIES;
  const displayProducts = products && products.length > 0 ? products.slice(0, 4) : [];
  const displayPosts = posts && posts.length > 0 ? posts.slice(0, 3) : [];
  const displayFaqs = DEFAULT_FAQS.slice(0, 8);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubState("loading");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubState("success");
      setEmail("");
    } catch {
      setSubState("error");
    }
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setContactState("loading");
    setContactError("");
    try {
      const result = await submitContactMessage({ success: false }, formData);
      if (result.success) {
        setContactState("success");
        form.reset();
      } else {
        setContactState("error");
        setContactError(result.error || "Could not send message. Please try again.");
      }
    } catch {
      setContactState("error");
      setContactError("Could not send message right now. Please try again shortly.");
    }
  };

  return (
    <main
      className={`${playfairHeadingFont.variable} ${interBodyFont.variable} ${interBodyFont.className} trl-home-typography min-h-screen bg-white text-trl-black font-sans overflow-x-clip`}
      style={
        {
          "--font-anek": "var(--font-home-body)",
          "--font-poppins": "var(--font-home-body)",
        } as React.CSSProperties
      }
    >
      <style jsx global>{`
        .trl-home-typography .font-display {
          font-family: var(--font-home-display), Georgia, serif;
        }
      `}</style>
      {/* ===================================================================== */}
      {/* 1. HERO SECTION (REVERTED ORIGINAL OCEAN-TEAL STUDIO HERO)            */}
      {/* ===================================================================== */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative -mt-[86px] sm:-mt-[96px] pt-[112px] sm:pt-[128px] pb-14 sm:pb-20 bg-[radial-gradient(ellipse_at_bottom_right,_#3A8D94_0%,_#1A4B5A_48%,_#0D1F30_100%)] text-white overflow-hidden"
      >
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5 lg:self-end lg:pb-0 lg:translate-y-5 lg:pl-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={HERO_SLIDES[activeHeroSlide].id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="space-y-4"
              >
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/75">
                  {HERO_SLIDES[activeHeroSlide].eyebrow}
                </p>

                <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-normal tracking-[-0.03em] leading-[1.04] text-white">
                  <span className="block">{HERO_SLIDES[activeHeroSlide].titleLine1}</span>
                  <span className="block text-white/95">{HERO_SLIDES[activeHeroSlide].titleLine2}</span>
                </h1>

                <p className="text-[15px] sm:text-base text-white/75 max-w-md leading-[1.6]">
                  {HERO_SLIDES[activeHeroSlide].description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={HERO_SLIDES[activeHeroSlide].primaryHref}
                    className="inline-flex items-center justify-center rounded-full bg-[#1C3548]/95 hover:bg-trl-teal hover:text-trl-black border border-white/15 text-white text-xs sm:text-[13px] font-medium px-6 py-3 shadow-lg transition-all"
                  >
                    {HERO_SLIDES[activeHeroSlide].primaryLabel}
                  </Link>
                  <Link
                    href={HERO_SLIDES[activeHeroSlide].secondaryHref}
                    className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 hover:bg-white/15 text-white text-xs sm:text-[13px] font-medium px-6 py-3 transition-colors"
                  >
                    {HERO_SLIDES[activeHeroSlide].secondaryLabel}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Subtle Hero Slider Controls */}
            <div className="pt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveHeroSlide((prev) =>
                    prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
                  )
                }
                aria-label="Previous hero slide"
                className="w-7 h-7 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveHeroSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeHeroSlide === idx
                      ? "w-6 bg-trl-teal"
                      : "w-2 bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
              <button
                type="button"
                onClick={() =>
                  setActiveHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                aria-label="Next hero slide"
                className="w-7 h-7 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Visual: Studio True Science Lab Vial + Floating Glassmorphism Cards */}
          <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[480px] flex items-center justify-center">
            {/* Stationary Studio Background Card */}
            <div className="relative w-full max-w-[560px] aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="/assets/brand/trl-hero-studio-bg.jpg"
                alt=""
                aria-hidden="true"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_48%,_rgba(16,44,62,0.75)_100%)]"
              />
            </div>

            {/* Sliding Vial Cutout Only (slides right toward screen edge on scroll + gentle static drift/lean) */}
            <motion.div
              style={{ x: vialSlideX }}
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center will-change-transform"
            >
              <div
                style={{
                  transform: `translate3d(${heroParallax.mx * 10}px, ${heroParallax.my * 8}px, 0) rotate(${heroParallax.mx * 2.2}deg)`,
                  transition: "transform 0.65s cubic-bezier(0.22, 0.8, 0.24, 1)",
                }}
                className="will-change-transform"
              >
                <div className="relative w-[175px] sm:w-[215px] lg:w-[228px] aspect-[466/940] trl-vial-drift drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)]">
                  <Image
                    src="/assets/brand/tsl-hero-vial-cutout-v2.png"
                    alt="True Science Lab Retatrutide 10 mg Peptide Vial"
                    fill
                    priority
                    sizes="(max-width: 640px) 190px, 255px"
                    className="object-contain"
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating Glass Checklist Card (Left of Vial) */}
            <div className="hidden sm:block absolute left-0 xl:left-2 top-[22%] z-20 rounded-2xl bg-white/14 backdrop-blur-md border border-white/25 px-4 py-3 text-xs text-white/95 shadow-xl space-y-1.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-trl-teal shrink-0" />
                <span>≥99% purity confirmed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-trl-teal shrink-0" />
                <span>Molecular mass verified</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-trl-teal shrink-0" />
                <span>Downloadable lot COA</span>
              </div>
            </div>

            {/* Floating Glass Batch Verification Card (Bottom-Right) */}
            <div className="absolute right-0 sm:right-2 bottom-2 sm:bottom-4 z-20 w-[265px] sm:w-[325px] rounded-2xl bg-white/18 backdrop-blur-xl border border-white/30 p-4 sm:p-5 text-white shadow-2xl">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/80">
                  Lot Documentation
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-100 text-[10px] font-semibold">
                  <ShieldCheck className="w-3 h-3" />
                  Passed
                </span>
              </div>

              <div className="mt-1.5 flex items-center gap-2.5">
                <span className="text-sm sm:text-base font-bold text-white">
                  Retatrutide 10 mg
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-medium text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
                  Current Lot
                </span>
              </div>

              <div className="mt-3 space-y-1 text-xs text-white/85">
                <div className="flex items-center justify-between">
                  <span>Test Method</span>
                  <span className="font-semibold text-white">RP-HPLC &amp; LC-MS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Assay Result</span>
                  <span className="font-semibold text-trl-teal">99.4% Purity</span>
                </div>
              </div>

              <div className="mt-3.5 h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-sky-200 to-trl-teal" />
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] text-white/80">
                <span>Lyophilized</span>
                <span>Lab Tested</span>
                <span>Lot Archived</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. ANALYTICAL VERIFICATION BAND (PASTEL WASH + CARDS)                 */}
      {/* ===================================================================== */}
      <section className="trl-wash-band border-y border-trl-black/[0.05] py-16 sm:py-20">
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Top Row: Heading Left + 2 Method Cards Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-5 space-y-3">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Analytical Standards
              </span>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.05] text-trl-black">
                Third-party confirmed.
              </h2>
              <p className="text-sm sm:text-base text-trl-muted leading-relaxed">
                Independent assay testing for purity and molecular mass, with downloadable reports
                linked directly to every vial lot.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Microscope,
                  title: "Reverse-Phase HPLC",
                  tag: "Purity assay",
                  desc: "Resolves the target sequence from minor synthesis peaks to verify area-percent purity before release.",
                },
                {
                  icon: ShieldCheck,
                  title: "Mass Spectrometry",
                  tag: "Sequence check",
                  desc: "Matches observed molecular weight to theoretical peptide mass so every batch meets spec.",
                },
              ].map((method) => {
                const Icon = method.icon;
                return (
                  <div key={method.title} className="trl-card rounded-[24px] p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-2xl bg-trl-tealSoft flex items-center justify-center text-trl-tealDark">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-ui text-[11.5px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-trl-muted">
                        {method.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-trl-black">
                      {method.title}
                    </h3>
                    <p className="text-sm text-trl-muted leading-relaxed">
                      {method.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Row: Release Checks Matrix + COA Portal Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-8 trl-card rounded-[24px] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-trl-black/[0.07]">
                <h3 className="font-display text-lg font-semibold text-trl-black">
                  Batch Release Panel
                </h3>
                <span className="font-ui text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Verified Standard
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-px bg-trl-black/[0.07] rounded-2xl overflow-hidden border border-trl-black/[0.07]">
                {RELEASE_CHECKS.map((item) => (
                  <div key={item.name} className="bg-white p-4 space-y-1">
                    <span className="block text-[13px] font-semibold text-trl-black">{item.name}</span>
                    <span className="block text-xs text-trl-muted">{item.standard}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 trl-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="font-ui text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                  Batch Records
                </span>
                <h3 className="font-display text-2xl font-semibold text-trl-black leading-tight">
                  Find your lot report in seconds.
                </h3>
                <p className="text-sm text-trl-muted leading-relaxed">
                  Search published lab certificates by peptide name or printed vial lot number.
                </p>
              </div>
              <Link
                href="/certificates"
                className="trl-pill mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-5 py-3 text-xs sm:text-sm font-semibold"
              >
                <span>Search COA Records</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. FEATURED COMPOUNDS (LIVE DATA, ROOMY 4-COLUMN GRID)                */}
      {/* ===================================================================== */}
      {displayProducts.length > 0 && (
        <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Top Formulations
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
                Popular peptides
              </h2>
            </div>
            <Link
              href="/shop"
              className="trl-pill inline-flex items-center gap-2 rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/50 px-5 py-2.5 text-xs font-semibold text-trl-black self-start sm:self-auto"
            >
              <span>Browse all vials</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayProducts.map((product, idx) => (
              <ShopProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* 4. FULFILLMENT & COLD-CHAIN STEPPER (SCROLL-PINNED PROGRESS)          */}
      {/* ===================================================================== */}
      <section
        ref={fulfillmentRef}
        className="relative bg-[#F6F8FC] border-y border-trl-black/[0.05] lg:h-[220vh]"
      >
        <div className="lg:sticky lg:top-24 lg:min-h-[calc(100vh-6rem)] flex items-center py-16 sm:py-20">
          <div className="w-full max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                  Storage &amp; Dispatch
                </span>
                <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.05] text-trl-black">
                  Sealed from synthesis to lab bench.
                </h2>
                <p className="text-sm sm:text-base text-trl-muted leading-relaxed max-w-lg">
                  Lyophilized vials remain in climate-controlled US storage and ship inside
                  cushioned, discreet insulated packaging.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-2">
                  {[
                    { icon: Snowflake, label: "Cold stored" },
                    { icon: PackageCheck, label: "Cushion packed" },
                    { icon: Truck, label: "Tracked ship" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-2 text-[13px] font-semibold text-trl-black">
                        <Icon className="w-4 h-4 text-trl-tealDark shrink-0" />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 trl-card rounded-[28px] p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-trl-black/[0.06]">
                  <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                    Step 0{activeFulfillmentStep + 1} / 04 ·{" "}
                    {FULFILLMENT_STEPS[activeFulfillmentStep].label}
                  </span>
                  <span className="hidden lg:inline-block font-ui text-[10px] font-medium text-trl-muted">
                    Scroll to advance
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {FULFILLMENT_STEPS.map((step, i) => {
                    const isReached = i <= activeFulfillmentStep;
                    const isCurrent = i === activeFulfillmentStep;
                    const segScale = i === 0 ? seg1Scale : i === 1 ? seg2Scale : seg3Scale;

                    return (
                      <div key={step.label} className="relative space-y-2.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-ui w-8 h-8 rounded-full text-xs font-semibold inline-flex items-center justify-center shrink-0 transition-all duration-300 ${
                              isCurrent
                                ? "bg-trl-tealDark text-white ring-4 ring-trl-teal/35 scale-110 shadow-sm"
                                : isReached
                                ? "bg-trl-navy text-white"
                                : "bg-slate-200/80 text-slate-500"
                            }`}
                          >
                            {i + 1}
                          </span>
                          {i < FULFILLMENT_STEPS.length - 1 && (
                            <span className="hidden sm:block relative h-[2px] flex-1 bg-trl-black/10 rounded-full overflow-hidden">
                              <motion.span
                                style={{ scaleX: segScale }}
                                className="absolute inset-0 origin-left bg-gradient-to-r from-trl-tealDark to-trl-teal rounded-full"
                              />
                            </span>
                          )}
                        </div>
                        <div>
                          <span
                            className={`block text-sm font-semibold transition-colors duration-300 ${
                              isReached ? "text-trl-black" : "text-trl-black/45"
                            }`}
                          >
                            {step.label}
                          </span>
                          <span
                            className={`block text-[13px] transition-colors duration-300 ${
                              isReached ? "text-trl-muted" : "text-trl-muted/55"
                            }`}
                          >
                            {step.detail}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. RESEARCH CATEGORIES                                                */}
      {/* ===================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
              Compound Classes
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
              Shop by pathway
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {displayCategories.map((cat, idx) => {
            const tile = CATEGORY_TILE_STYLES[idx % CATEGORY_TILE_STYLES.length];
            const pathwayImage = getPathwayImage(cat.name, idx);
            return (
              <Link
                key={cat.id}
                href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                className="group trl-card rounded-[24px] p-3 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div
                  className={`relative aspect-square rounded-[18px] overflow-hidden p-3 flex flex-col justify-between border border-trl-black/[0.05] ${tile.bg}`}
                >
                  <Image
                    src={pathwayImage}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-trl-black/25"
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-ui text-[11px] font-semibold tracking-[0.08em] text-trl-black/80 bg-white/85 backdrop-blur-md px-2.5 py-0.5 rounded-full tabular-nums shadow-2xs">
                      {tile.code}
                    </span>
                    <span className="w-6 h-6 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-2xs">
                      <ArrowRight className="w-3 h-3 text-trl-black/70 group-hover:text-trl-black group-hover:translate-x-0.5 transition-all" />
                    </span>
                  </div>

                  <span className="relative z-10 self-start font-ui text-[11px] font-semibold text-trl-black/85 bg-white/85 backdrop-blur-md px-2.5 py-1 rounded-full truncate max-w-full shadow-2xs">
                    {tile.subtitle}
                  </span>
                </div>

                <div className="pt-3 pb-1 px-1">
                  <h3 className="font-display text-sm font-semibold text-trl-black line-clamp-1 group-hover:text-trl-tealDark transition-colors">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. DARK MIDNIGHT NAVY FEATURE BANNER (TSL CALCULATOR TOOL)            */}
      {/* ===================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-4">
        <div className="trl-night-surface rounded-[32px] sm:rounded-[36px] p-8 sm:p-12 lg:p-14 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_24px_60px_-24px_rgba(10,25,48,0.45)]">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-ui inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-trl-teal text-[11px] font-semibold">
              <Calculator className="w-3.5 h-3.5" />
              Lab Calculator
            </span>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.05]">
                Dilution math, made effortless.
              </h2>
              <p className="text-[15px] sm:text-base text-white/70 max-w-xl leading-[1.6]">
              Run quick reconstitution ratios, concentration targets, and volumetric unit visuals
              right inside our interactive peptide tool.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/peptide-calculator"
              className="trl-pill inline-flex items-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft text-trl-navy px-7 py-3.5 text-sm font-semibold shadow-sm"
            >
              <span>Launch Tool</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. RESEARCH JOURNAL                                                   */}
      {/* ===================================================================== */}
      {displayPosts.length > 0 && (
        <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Technical Notes
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
                Research briefs &amp; insights
              </h2>
            </div>
            <Link
              href="/blog"
              className="trl-pill inline-flex items-center gap-2 rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/50 px-5 py-2.5 text-xs font-semibold text-trl-black self-start sm:self-auto"
            >
              <span>All guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {displayPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group trl-card rounded-[24px] overflow-hidden flex flex-col hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <Image
                    src={post.image || "/assets/blogs/trl-blog-hplc.jpg"}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-trl-muted">
                      <span className="font-ui font-semibold text-trl-tealDark">{post.tag}</span>
                      {post.readTime && <span>· {post.readTime}</span>}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-trl-black leading-snug line-clamp-2 group-hover:text-trl-tealDark transition-colors">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-sm text-trl-muted leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <span className="font-ui inline-flex items-center gap-1.5 text-xs font-semibold text-trl-black pt-1">
                    Read brief
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* 8. QUESTIONS — CLEAN 2-COLUMN HAIRLINE ACCORDION                      */}
      {/* ===================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-trl-black/[0.06]">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
            Common questions
          </h2>
          <Link
            href="/faq"
            className="text-sm font-semibold text-trl-tealDark hover:underline underline-offset-4"
          >
            Full FAQ &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {displayFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="border-t border-trl-black/[0.09]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-start justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-sans text-base sm:text-[18px] font-semibold leading-snug text-trl-black group-hover:text-trl-tealDark transition-colors">
                    {faq.question}
                  </span>
                  <span className="shrink-0 mt-1 text-trl-muted group-hover:text-trl-black">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-6 pr-8 text-[15px] sm:text-base text-trl-muted leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8.5 CONTACT US SECTION (DIRECTLY BELOW FAQ)                           */}
      {/* ===================================================================== */}
      <section
        id="contact"
        className="max-w-[1392px] mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-trl-black/[0.06] scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Heading + Direct Support Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Direct Support
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] leading-[1.06] text-trl-black">
                Connect with our lab desk.
              </h2>
              <p className="text-sm sm:text-base text-trl-muted leading-relaxed max-w-md">
                Need a batch certificate, shipping update, or bulk lab quote? Message us and our
                team will respond promptly.
              </p>
            </div>

            <div className="trl-night-surface rounded-[24px] p-6 text-white space-y-5 shadow-[0_18px_40px_-22px_rgba(10,25,48,0.45)]">
              <div className="space-y-1">
                <span className="font-ui block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-trl-teal">
                  Support Email
                </span>
                <a
                  href="mailto:orders@truesciencelab.com"
                  className="inline-flex items-center gap-2 font-display text-lg font-semibold text-white hover:text-trl-teal transition-colors"
                >
                  <Mail className="w-4 h-4 text-trl-teal shrink-0" />
                  <span>orders@truesciencelab.com</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/12 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-white/50 text-[11px]">Reply Window</span>
                  <span className="mt-1 block font-semibold text-white">Under 24 business hrs</span>
                </div>
                <div>
                  <span className="block text-white/50 text-[11px]">Batch Archive</span>
                  <Link
                    href="/certificates"
                    className="mt-1 inline-flex items-center gap-1 font-semibold text-trl-teal hover:text-white transition-colors"
                  >
                    <span>View Reports</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Crisp White Contact Form Card */}
          <div className="lg:col-span-7 trl-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-center">
            {contactState === "success" ? (
              <div className="py-10 text-center space-y-3">
                <span className="mx-auto w-12 h-12 rounded-full bg-trl-tealSoft text-emerald-700 inline-flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </span>
                <h3 className="font-display text-2xl font-semibold text-trl-black">
                  Inquiry submitted
                </h3>
                <p className="text-sm text-trl-muted max-w-sm mx-auto">
                  Thanks for contacting us. Our desk will reply directly to the email address you
                  entered.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setContactState("idle")}
                    className="trl-pill rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/50 px-5 py-2.5 text-xs font-semibold text-trl-black cursor-pointer"
                  >
                    New inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="home-contact-name" className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black">
                      Name
                    </label>
                    <input
                      id="home-contact-name"
                      name="name"
                      type="text"
                      placeholder="Dr. Jordan Patel"
                      className="w-full rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.08] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:outline-none focus:bg-white focus:border-trl-tealDark transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="home-contact-email" className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black">
                      Email <span className="text-emerald-700">*</span>
                    </label>
                    <input
                      id="home-contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="name@researchlab.org"
                      className="w-full rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.08] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:outline-none focus:bg-white focus:border-trl-tealDark transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="home-contact-subject" className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black">
                      Subject
                    </label>
                    <input
                      id="home-contact-subject"
                      name="subject"
                      type="text"
                      placeholder="COA request, bulk quote, or help"
                      className="w-full rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.08] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:outline-none focus:bg-white focus:border-trl-tealDark transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="home-contact-order" className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black">
                      Order number <span className="text-trl-muted font-normal">(optional)</span>
                    </label>
                    <input
                      id="home-contact-order"
                      name="orderNumber"
                      type="text"
                      placeholder="e.g. TSL-2048"
                      className="w-full rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.08] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:outline-none focus:bg-white focus:border-trl-tealDark transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="home-contact-message" className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black">
                    Message <span className="text-emerald-700">*</span>
                  </label>
                  <textarea
                    id="home-contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your compound, lot, or order inquiry..."
                    className="w-full rounded-2xl bg-[#F6F8FC] border border-trl-black/[0.08] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:outline-none focus:bg-white focus:border-trl-tealDark transition-colors resize-none"
                  />
                </div>

                {contactState === "error" && (
                  <p className="text-xs text-red-600 font-medium">{contactError}</p>
                )}

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/contact-us"
                    className="text-xs font-medium text-trl-muted hover:text-trl-black underline underline-offset-4 transition-colors"
                  >
                    Full contact page
                  </Link>
                  <button
                    type="submit"
                    disabled={contactState === "loading"}
                    className="trl-pill inline-flex items-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-7 py-3 text-sm font-semibold cursor-pointer disabled:opacity-60"
                  >
                    <span>{contactState === "loading" ? "Sending..." : "Submit inquiry"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 9. LAB NOTICES EMAIL CAPTURE (HORIZONTAL PASTEL WASH CARD)            */}
      {/* ===================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20 pt-4">
        <div className="trl-wash-x rounded-[28px] p-7 sm:p-10 lg:p-12 border border-trl-black/[0.05] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-normal tracking-[-0.03em] text-trl-black">
              Batch updates from True Science Lab
            </h2>
            <p className="text-sm sm:text-[15px] text-trl-muted leading-relaxed max-w-md">
              Fresh lot drops, new COA filings, and catalog additions sent sparingly. Never spam.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subState === "success" ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Subscribed to batch updates.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:justify-end"
              >
                <div className="relative flex-1 sm:max-w-xs">
                  <Mail className="w-4 h-4 text-trl-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email"
                    aria-label="Email address"
                    className="w-full rounded-full bg-white/95 border border-trl-black/10 pl-10 pr-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/70 focus:outline-none focus:border-trl-tealDark shadow-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={subState === "loading"}
                  className="trl-pill rounded-full bg-trl-black hover:bg-trl-navy text-white px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-60"
                >
                  {subState === "loading" ? "Sending..." : "Subscribe"}
                </button>
              </form>
            )}
            {subState === "error" && (
              <p className="mt-2 text-xs text-red-600 lg:text-right">
                Could not subscribe right now. Please try again shortly.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
