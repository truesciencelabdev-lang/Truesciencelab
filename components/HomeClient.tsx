"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import TrlVial3D from "@/components/three/TrlVial3D";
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
  ShieldCheck,
  Snowflake,
  Truck,
} from "lucide-react";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import type { CategoryCardData } from "@/components/CategoriesSection";
import type { BlogPostCardData } from "@/components/BlogSection";
import ShopProductCard from "@/components/shop/ShopProductCard";
import type { VialLandingFraction } from "@/components/home/VialBox3DShowcase";
import Footer from "@/components/Footer";
import { FaqAccordionGrid } from "@/components/FAQSection";
import { DEFAULT_FAQS } from "@/lib/defaultFaqs";
import { submitContactMessage } from "@/app/(frontend)/contact-us/actions";

const VialBox3DShowcase = dynamic(
  () => import("@/components/home/VialBox3DShowcase"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[360px] sm:h-[440px] lg:h-[500px] rounded-[28px] bg-[#F6F8FC] animate-pulse" />
    ),
  }
);

const VialJourney3D = dynamic(() => import("@/components/home/VialJourney3D"), {
  ssr: false,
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
  { id: "glp-1", name: "GLP-1 & Metabolic", slug: "glp-1-metabolic-research-compounds", image: "/assets/categories/pathway-01-metabolic.jpg" },
  { id: "healing", name: "Healing & Recovery", slug: "healing-recovery-research-compounds", image: "/assets/categories/pathway-02-healing.jpg" },
  { id: "longevity", name: "Longevity & Cellular", slug: "longevity-anti-aging-research-compounds", image: "/assets/categories/pathway-03-longevity.jpg" },
  { id: "cognitive", name: "Cognitive & Nootropic", slug: "cognitive-nootropic-research-compounds", image: "/assets/categories/pathway-04-cognitive.jpg" },
  { id: "gh", name: "GH Secretagogues", slug: "growth-hormone-secretagogue-research-compounds", image: "/assets/categories/pathway-05-gh.jpg" },
  { id: "hormonal", name: "Sexual & Hormonal", slug: "sexual-hormonal-research-compounds", image: "/assets/categories/pathway-06-hormonal.jpg" },
  { id: "cosmetic", name: "Cosmetic & Dermal", slug: "cosmetic-skin-research-compounds", image: "/assets/categories/pathway-07-cosmetic.jpg" },
  { id: "supplies", name: "Lab Supplies", slug: "reconstitution-lab-supplies", image: "/assets/categories/pathway-08-supplies.jpg" },
];

const CATEGORY_TILE_STYLES = [
  {
    bg: "bg-[linear-gradient(145deg,#E6FAF3_0%,#D2F2EA_58%,#F3FCFA_100%)]",
    iconColor: "text-emerald-800",
    code: "01",
    subtitle: "Metabolic signaling",
    badge: "Incretin & GLP",
    description: "Multi-receptor agonists assayed for metabolic and glycemic pathway studies.",
  },
  {
    bg: "bg-[linear-gradient(145deg,#EBF4FD_0%,#D6E8FB_58%,#F5F9FE_100%)]",
    iconColor: "text-sky-900",
    code: "02",
    subtitle: "Tissue signaling",
    badge: "Repair & Recovery",
    description: "Lyophilized peptides formulated for cellular repair and angiogenesis research.",
  },
  {
    bg: "bg-[linear-gradient(145deg,#EFECFD_0%,#DFD9FA_58%,#F8F7FE_100%)]",
    iconColor: "text-indigo-900",
    code: "03",
    subtitle: "Mitochondrial focus",
    badge: "NAD+ & Longevity",
    description: "Compounds targeting sirtuin activation, telomere, and redox balance.",
  },
  {
    bg: "bg-[linear-gradient(145deg,#EEF2F7_0%,#DCE4EE_58%,#F7F9FB_100%)]",
    iconColor: "text-slate-800",
    code: "04",
    subtitle: "Neural pathways",
    badge: "Neuropeptides",
    description: "High-purity neuropeptide sequences for synaptic and cognitive assays.",
  },
  {
    bg: "bg-[linear-gradient(145deg,#E7F4F6_0%,#D0E8EC_58%,#F3FAFB_100%)]",
    iconColor: "text-teal-900",
    code: "05",
    subtitle: "Pituitary axis",
    badge: "GH Secretagogues",
    description: "GHRH and ghrelin-mimetic analogs verified by mass spectrometry.",
  },
  {
    bg: "bg-[linear-gradient(145deg,#F6EEF2_0%,#EADCE4_58%,#FBF7F9_100%)]",
    iconColor: "text-rose-900",
    code: "06",
    subtitle: "Endocrine axis",
    badge: "Hormonal Signaling",
    description: "Melanocortin and hypothalamic analogs for neuroendocrine receptor studies.",
  },
  {
    bg: "bg-[linear-gradient(145deg,#EAF6F5_0%,#D4ECE9_58%,#F4FBFA_100%)]",
    iconColor: "text-teal-900",
    code: "07",
    subtitle: "Dermal matrix",
    badge: "Copper Tripeptides",
    description: "Matrikine and copper-chelated sequences for extracellular matrix assays.",
  },
  {
    bg: "bg-[linear-gradient(145deg,#F0F2F5_0%,#E0E5EC_58%,#F8F9FB_100%)]",
    iconColor: "text-trl-navy",
    code: "08",
    subtitle: "Diluents & vials",
    badge: "Lab Supplies",
    description: "Sterile bacteriostatic diluents and borosilicate accessories for prep.",
  },
];

const PATHWAY_IMAGES = [
  "/assets/categories/pathway-01-metabolic.jpg",
  "/assets/categories/pathway-02-healing.jpg",
  "/assets/categories/pathway-03-longevity.jpg",
  "/assets/categories/pathway-04-cognitive.jpg",
  "/assets/categories/pathway-05-gh.jpg",
  "/assets/categories/pathway-06-hormonal.jpg",
  "/assets/categories/pathway-07-cosmetic.jpg",
  "/assets/categories/pathway-08-supplies.jpg",
];

function getPathwayImage(name: string, idx: number): string {
  const n = name.toLowerCase();
  if (n.includes("glp") || n.includes("metabolic")) return PATHWAY_IMAGES[0];
  if (n.includes("heal") || n.includes("recover")) return PATHWAY_IMAGES[1];
  if (n.includes("longev") || n.includes("cell")) return PATHWAY_IMAGES[2];
  if (n.includes("cognit") || n.includes("nootrop") || n.includes("brain")) return PATHWAY_IMAGES[3];
  if (n.includes("gh") || n.includes("growth") || n.includes("secretag")) return PATHWAY_IMAGES[4];
  if (n.includes("sex") || n.includes("hormon") || n.includes("endocr")) return PATHWAY_IMAGES[5];
  if (n.includes("cosmet") || n.includes("skin") || n.includes("dermal")) return PATHWAY_IMAGES[6];
  if (n.includes("suppl") || n.includes("diluent") || n.includes("lab") || n.includes("nasal")) return PATHWAY_IMAGES[7];
  return PATHWAY_IMAGES[idx % PATHWAY_IMAGES.length];
}

const HERO_SLIDES = [
  {
    id: "retatrutide",
    image: "/assets/brand/tsl-retatrutide-vial.png",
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
    image: "/assets/brand/tsl-retatrutide-vial.png",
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
    image: "/assets/brand/tsl-retatrutide-vial.png",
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
  const newsletterRef = useRef<HTMLElement>(null);
  const newsletterInView = useInView(newsletterRef, { once: true, margin: "-100px" });
  const { scrollYProgress: fulfillmentScrollRaw } = useScroll({
    target: fulfillmentRef,
    offset: ["start 0.85", "end 0.35"],
  });
  const fulfillmentProgress = useSpring(fulfillmentScrollRaw, {
    stiffness: 420,
    damping: 34,
    restDelta: 0.005,
  });
  const seg1Scale = useTransform(fulfillmentProgress, [0.02, 0.28], [0, 1]);
  const seg2Scale = useTransform(fulfillmentProgress, [0.28, 0.54], [0, 1]);
  const seg3Scale = useTransform(fulfillmentProgress, [0.54, 0.8], [0, 1]);
  const [activeFulfillmentStep, setActiveFulfillmentStep] = useState(0);

  useMotionValueEvent(fulfillmentProgress, "change", (latest) => {
    if (latest >= 0.78) setActiveFulfillmentStep(3);
    else if (latest >= 0.52) setActiveFulfillmentStep(2);
    else if (latest >= 0.26) setActiveFulfillmentStep(1);
    else setActiveFulfillmentStep(0);
  });

  // Triggers earlier (top of box section at 95% down the viewport, vs. the old 72%) so
  // there's room for the flying-vial hand-off to play out at the very start of this same
  // timeline, while the calculator card above is still fully on screen.
  const boxSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: boxScrollRaw } = useScroll({
    target: boxSectionRef,
    offset: ["start 0.95", "end end"],
  });
  const boxProgress = useSpring(boxScrollRaw, {
    stiffness: 320,
    damping: 32,
    restDelta: 0.005,
  });
  const badgeRevealOpacity = useTransform(boxProgress, [0.85, 0.97], [0, 1]);
  const badgeRevealY = useTransform(boxProgress, [0.85, 0.97], [10, 0]);
  const [activeBoxStage, setActiveBoxStage] = useState(0);

  useMotionValueEvent(boxProgress, "change", (latest) => {
    if (latest >= 0.4) setActiveBoxStage(2);
    else if (latest >= 0.22) setActiveBoxStage(1);
    else setActiveBoxStage(0);
  });

  // The same two true-3D vial objects travel continuously from the Lab Calculator card
  // into the box as the user scrolls (VialJourney3D.tsx) — one mesh per vial, created
  // once and never destroyed or swapped. It reads this same `boxProgress` value that
  // also drives the box's own lid-close (see VialBox3DShowcase), so the flight and the
  // box can never drift out of sync, and lands on the box's real, camera-projected
  // compartment position (reported via onVialTargetsReady) rather than a guessed
  // container fraction. The calculator card below keeps layout-only placeholders (not
  // the real vial art) so this overlay can measure their on-screen rect as the flight's
  // start point.
  const boxVisualRef = useRef<HTMLDivElement>(null);
  const banner1Ref = useRef<HTMLDivElement>(null);
  const banner2Ref = useRef<HTMLDivElement>(null);
  const vialTargetFracRef = useRef<{
    v1: VialLandingFraction;
    v2: VialLandingFraction;
  } | null>(null);

  const handleVialTargetsReady = useRef((targets: {
    v1: VialLandingFraction;
    v2: VialLandingFraction;
  }) => {
    vialTargetFracRef.current = targets;
  }).current;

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

  const [activeCategoryIdx, setActiveCategoryIdx] = useState<number>(0);
  const [email, setEmail] = useState("");
  const [subState, setSubState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [contactState, setContactState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [contactError, setContactError] = useState("");

  const displayCategories =
    categories && categories.length > 0 ? categories.slice(0, 8) : FALLBACK_CATEGORIES;
  const displayProducts = products && products.length > 0 ? products.slice(0, 4) : [];
  const displayPosts = posts && posts.length > 0 ? posts.slice(0, 3) : [];

  // Auto-advances the pathway coverflow every 4s; restarting on every change (including a
  // manual arrow click) keeps a consistent 4s cadence either way instead of fighting it.
  useEffect(() => {
    const total = displayCategories.length;
    if (total <= 1) return;
    const timer = setInterval(() => {
      setActiveCategoryIdx((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeCategoryIdx, displayCategories.length]);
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
      className="trl-home-typography min-h-screen bg-white text-trl-black font-sans overflow-x-clip"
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
        className="relative -mt-[68px] sm:-mt-[84px] min-h-[calc(100svh+68px)] sm:min-h-[calc(100svh+84px)] flex flex-col justify-center pt-[110px] sm:pt-[122px] pb-14 sm:pb-20 bg-[radial-gradient(ellipse_at_bottom_right,_#3A8D94_0%,_#1A4B5A_48%,_#0D1F30_100%)] text-white overflow-hidden"
      >
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
          {/* Left Copy (below vial & centered on mobile; left column on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-4 sm:space-y-5 text-center lg:text-left lg:self-end lg:pb-0 lg:translate-y-5 lg:pl-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={HERO_SLIDES[activeHeroSlide].id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="space-y-3.5 sm:space-y-4"
              >
                <p className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-white/75">
                  {HERO_SLIDES[activeHeroSlide].eyebrow}
                </p>

                <h1 className="font-display text-[36px] sm:text-6xl lg:text-[68px] font-normal tracking-[-0.03em] leading-[1.04] text-white">
                  <span className="block">{HERO_SLIDES[activeHeroSlide].titleLine1}</span>
                  <span className="block text-white/95">{HERO_SLIDES[activeHeroSlide].titleLine2}</span>
                </h1>

                <p className="text-[14px] sm:text-base text-white/75 max-w-md mx-auto lg:mx-0 leading-[1.6]">
                  {HERO_SLIDES[activeHeroSlide].description}
                </p>

              </motion.div>
            </AnimatePresence>

            <div className="pt-2 flex items-center justify-center lg:justify-start">
              <Link
                href="/shop"
                className="trl-pill inline-flex items-center gap-2.5 rounded-full bg-black hover:bg-neutral-900 text-white text-[13.5px] sm:text-sm font-medium px-7 py-3.5 shadow-lg transition-all"
              >
                <span>Shop research compounds</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Visual: Studio True Science Lab Vial + Floating Glassmorphism Cards (first on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative flex flex-col items-center justify-center min-h-[340px] sm:min-h-[440px] lg:min-h-[480px]">
            <div className="relative w-full min-h-[340px] sm:min-h-[440px] lg:min-h-[480px] flex items-center justify-center">
              {/* Stationary Studio Background Card */}
              <div className="relative w-full max-w-[560px] aspect-[4/3] rounded-3xl overflow-hidden">
                <Image
                  src="/assets/brand/studio-backdrop-teal.jpg"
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
                  <div className="relative w-[136px] min-[400px]:w-[148px] sm:w-[215px] lg:w-[228px] -translate-x-14 min-[400px]:-translate-x-12 sm:translate-x-0 aspect-[408/933] trl-vial-drift drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)]">
                    <Image
                      src="/assets/brand/tsl-hero-vial-3d.png"
                      alt="True Science Lab Retatrutide 10 mg Peptide Vial"
                      fill
                      priority
                      sizes="(max-width: 640px) 175px, 255px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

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

            {/* Floating Glass Batch Verification Card (Proportionally scaled across all screen sizes) */}
            <div className="absolute right-0 sm:right-2 bottom-2 sm:bottom-4 z-20 w-[184px] min-[400px]:w-[204px] sm:w-[300px] lg:w-[325px] rounded-xl sm:rounded-2xl bg-white/18 backdrop-blur-xl border border-white/30 p-2.5 sm:p-4 lg:p-5 text-white shadow-2xl">
              <div className="flex items-center justify-between gap-1 sm:gap-2">
                <span className="text-[8px] sm:text-[10.5px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-white/80 whitespace-nowrap">
                  Lot Documentation
                </span>
                <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-100 text-[8px] sm:text-[10px] font-semibold shrink-0">
                  <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  Passed
                </span>
              </div>

              <div className="mt-1 sm:mt-1.5 flex items-center gap-1 sm:gap-2 flex-nowrap">
                <span className="text-[11px] sm:text-sm lg:text-base font-bold text-white whitespace-nowrap">
                  Retatrutide 10 mg
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-white/15 text-[7.5px] sm:text-[10px] font-medium text-white/90 whitespace-nowrap shrink-0">
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-trl-teal" />
                  Current Lot
                </span>
              </div>

              <div className="mt-1.5 sm:mt-3 space-y-0.5 sm:space-y-1 text-[9.5px] sm:text-xs text-white/85">
                <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                  <span>Test Method</span>
                  <span className="font-semibold text-white whitespace-nowrap">RP-HPLC &amp; LC-MS</span>
                </div>
                <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                  <span>Assay Result</span>
                  <span className="font-semibold text-trl-teal whitespace-nowrap">99.4% Purity</span>
                </div>
              </div>

              <div className="mt-2 sm:mt-3.5 h-1 sm:h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-sky-200 to-trl-teal" />
              </div>

              <div className="mt-1.5 sm:mt-2 flex items-center justify-between text-[8.5px] sm:text-[11px] text-white/80">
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
      <section className="trl-wash-band border-y border-trl-black/[0.05] py-12 sm:py-20">
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          {/* Top Row: Heading Left + 2 Method Cards Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-end">
            <div className="lg:col-span-5 space-y-2.5 sm:space-y-3">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Analytical Standards
              </span>
              <h2 className="font-display text-[28px] sm:text-5xl lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.06] text-trl-black">
                Third-party confirmed.
              </h2>
              <p className="text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                Independent assay testing for purity and molecular mass, with downloadable reports
                linked directly to every vial lot.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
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
                  <div
                    key={method.title}
                    className="trl-card rounded-2xl sm:rounded-[24px] p-3.5 sm:p-6 space-y-2.5 sm:space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2.5 sm:space-y-3">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-trl-tealSoft flex items-center justify-center text-trl-tealDark shrink-0">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </span>
                        <span className="font-ui text-[9.5px] sm:text-[11.5px] font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-slate-100 text-trl-muted whitespace-nowrap">
                          {method.tag}
                        </span>
                      </div>
                      <h3 className="font-display text-[15px] sm:text-xl font-semibold text-trl-black leading-snug">
                        {method.title}
                      </h3>
                      <p className="text-[11.5px] sm:text-sm text-trl-muted leading-relaxed">
                        {method.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Row: Release Checks Matrix + COA Portal Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            <div className="lg:col-span-8 trl-card rounded-2xl sm:rounded-[24px] p-4 sm:p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 pb-2.5 sm:pb-4 border-b border-trl-black/[0.07]">
                <h3 className="font-display text-[15px] sm:text-lg font-semibold text-trl-black">
                  Batch Release Panel
                </h3>
                <span className="font-ui text-[10px] sm:text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap shrink-0">
                  Verified Standard
                </span>
              </div>
              <div className="mt-3 sm:mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-px sm:bg-trl-black/[0.07] sm:rounded-2xl sm:overflow-hidden sm:border sm:border-trl-black/[0.07]">
                {RELEASE_CHECKS.map((item) => (
                  <div
                    key={item.name}
                    className="bg-[#F6F8FC] sm:bg-white rounded-xl sm:rounded-none p-2.5 sm:p-4 space-y-0.5 sm:space-y-1 border border-trl-black/[0.04] sm:border-0"
                  >
                    <span className="block text-[11.5px] sm:text-[13px] font-semibold text-trl-black leading-snug">{item.name}</span>
                    <span className="block text-[10.5px] sm:text-xs text-trl-muted leading-snug">{item.standard}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 trl-card rounded-2xl sm:rounded-[24px] p-4 sm:p-7 flex flex-col justify-between">
              <div className="space-y-1.5 sm:space-y-2">
                <span className="font-ui text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                  Batch Records
                </span>
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-trl-black leading-tight">
                  Find your lot report in seconds.
                </h3>
                <p className="text-xs sm:text-sm text-trl-muted leading-relaxed">
                  Search published lab certificates by peptide name or printed vial lot number.
                </p>
              </div>
              <Link
                href="/certificates"
                className="trl-pill mt-4 sm:mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold"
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
        <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="space-y-2">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Top Formulations
              </span>
              <h2 className="font-display text-[28px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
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
        className="relative bg-[radial-gradient(65%_55%_at_88%_14%,rgba(227,251,244,0.78)_0%,transparent_68%),radial-gradient(60%_60%_at_12%_84%,rgba(203,229,252,0.62)_0%,transparent_70%),linear-gradient(180deg,rgba(232,229,255,0.34)_0%,#F5F9FD_55%,#FAFBFD_100%)] border-b border-trl-black/[0.05] py-12 sm:py-20"
      >
        <div className="w-full">
          <div className="w-full max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                  Storage &amp; Dispatch
                </span>
                <h2 className="font-display text-[28px] sm:text-5xl lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.05] text-trl-black">
                  Sealed from synthesis to lab bench.
                </h2>
                <p className="text-[13.5px] sm:text-base text-trl-muted leading-relaxed max-w-lg">
                  Lyophilized vials remain in climate-controlled US storage and ship inside
                  cushioned, discreet insulated packaging.
                </p>

                <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2.5 sm:gap-4 pt-1 sm:pt-2">
                  {[
                    { icon: Snowflake, label: "Cold stored" },
                    { icon: PackageCheck, label: "Cushion packed" },
                    { icon: Truck, label: "Tracked ship" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-trl-black">
                        <Icon className="w-4 h-4 text-trl-tealDark shrink-0" />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 trl-card rounded-2xl sm:rounded-[28px] p-4 sm:p-8 space-y-3.5 sm:space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pb-3 border-b border-trl-black/[0.06]">
                  <span className="font-ui text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-trl-tealDark">
                    Step 0{activeFulfillmentStep + 1} / 04 ·{" "}
                    {FULFILLMENT_STEPS[activeFulfillmentStep].label}
                  </span>
                  <span className="hidden lg:inline-block font-ui text-[10px] font-medium text-trl-muted">
                    Scroll to advance
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-4 sm:gap-4">
                  {FULFILLMENT_STEPS.map((step, i) => {
                    const isReached = i <= activeFulfillmentStep;
                    const isCurrent = i === activeFulfillmentStep;
                    const segScale = i === 0 ? seg1Scale : i === 1 ? seg2Scale : seg3Scale;

                    return (
                      <div key={step.label} className="relative min-w-0 space-y-2 sm:space-y-2.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-ui w-7 h-7 sm:w-8 sm:h-8 rounded-full text-[11px] sm:text-xs font-semibold inline-flex items-center justify-center shrink-0 transition-all duration-150 ${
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
                        <div className="min-w-0">
                          <span
                            className={`block text-[12.5px] sm:text-sm font-semibold leading-snug break-words transition-colors duration-150 ${
                              isReached ? "text-trl-black" : "text-trl-black/45"
                            }`}
                          >
                            {step.label}
                          </span>
                          <span
                            className={`block text-[11px] sm:text-[13px] leading-snug break-words transition-colors duration-150 ${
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
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-14 sm:py-22 overflow-hidden">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-14">
          <span className="font-ui text-xs font-semibold uppercase tracking-[0.14em] text-trl-tealDark block">
            Compound Classes
          </span>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-normal tracking-[-0.03em] text-trl-black leading-[1.06]">
            Shop by pathway
          </h2>
          <p className="text-sm sm:text-base text-trl-muted leading-relaxed">
            Explore our HPLC-verified compound classes across metabolic, cellular, and neuroendocrine research.
          </p>
        </div>

        {/* Mobile: plain horizontal-scroll row (the absolute-positioned coverflow below
            doesn't support touch scrolling, so phones get a simple scrollable strip). */}
        <div className="sm:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {displayCategories.map((cat, idx) => {
            const tile = CATEGORY_TILE_STYLES[idx % CATEGORY_TILE_STYLES.length];
            const img = getPathwayImage(cat.name, idx);
            return (
              <Link
                key={cat.id}
                href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                className="group shrink-0 w-[260px] snap-start bg-white border border-trl-black/15 overflow-hidden shadow-[0_14px_34px_-12px_rgba(12,24,41,0.18)]"
              >
                <div className={`relative w-full h-[190px] overflow-hidden ${tile.bg}`}>
                  <Image
                    src={img}
                    alt={cat.name}
                    fill
                    unoptimized
                    loading="eager"
                    sizes="260px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-display text-xl font-normal tracking-[-0.02em] text-trl-black leading-tight">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs text-trl-muted leading-relaxed line-clamp-3 min-h-[48px]">
                    {tile.description}
                  </p>
                  <div className="mt-4">
                    <span className="inline-flex items-center justify-center bg-trl-black group-hover:bg-trl-tealDark text-white font-ui text-[11px] font-semibold uppercase tracking-[0.1em] px-5 py-3 transition-colors">
                      See in details
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Desktop / tablet: 3D depth coverflow */}
        {(() => {
          const total = displayCategories.length;
          const activeIdx = ((activeCategoryIdx % total) + total) % total;

          return (
            <div className="hidden sm:flex relative w-full h-[460px] sm:h-[520px] lg:h-[550px] items-center justify-center select-none">
              {/* Subtle radial ambient glow matching homepage palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[36px] bg-[radial-gradient(ellipse_at_center,#F1F8F7_0%,#F6F8FC_45%,transparent_78%)]"
              />

              {/* Left / Right Circular Navigation Arrows */}
              <button
                type="button"
                onClick={() => setActiveCategoryIdx((prev) => (prev - 1 + total) % total)}
                aria-label="Previous pathway"
                className="absolute left-1 sm:left-6 lg:left-12 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-trl-black text-trl-black hover:text-white border border-trl-black/10 shadow-[0_10px_28px_-8px_rgba(12,24,41,0.22)] flex items-center justify-center transition-all duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setActiveCategoryIdx((prev) => (prev + 1) % total)}
                aria-label="Next pathway"
                className="absolute right-1 sm:right-6 lg:right-12 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-trl-black text-trl-black hover:text-white border border-trl-black/10 shadow-[0_10px_28px_-8px_rgba(12,24,41,0.22)] flex items-center justify-center transition-all duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* 3D Depth Coverflow Stage */}
              {displayCategories.map((cat, idx) => {
                const tile = CATEGORY_TILE_STYLES[idx % CATEGORY_TILE_STYLES.length];
                const img = getPathwayImage(cat.name, idx);

                let offset = idx - activeIdx;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;

                let scale = 1;
                let tx = 0;
                let zIndex = 30;
                let opacity = 1;

                if (absOffset === 1) {
                  scale = 0.74;
                  tx = offset * 265;
                  zIndex = 20;
                  opacity = 0.92;
                } else if (absOffset === 2) {
                  scale = 0.46;
                  tx = offset * 235;
                  zIndex = 10;
                  opacity = 0.72;
                } else if (absOffset === 3) {
                  scale = 0.22;
                  tx = offset * 205;
                  zIndex = 5;
                  opacity = 0.45;
                } else if (absOffset >= 4) {
                  scale = 0.08;
                  tx = 0;
                  zIndex = 0;
                  opacity = 0;
                }

                return (
                  <div
                    key={cat.id}
                    onMouseEnter={() => {
                      if (!isCenter) setActiveCategoryIdx(idx);
                    }}
                    style={{
                      transform: `translate(calc(-50% + ${tx}px), -50%) scale(${scale})`,
                      zIndex,
                      opacity,
                    }}
                    className={`absolute left-1/2 top-1/2 w-[290px] sm:w-[360px] lg:w-[400px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      absOffset >= 4 ? "pointer-events-none" : ""
                    }`}
                  >
                    <Link
                      href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                      onClick={(e) => {
                        if (!isCenter) {
                          e.preventDefault();
                          setActiveCategoryIdx(idx);
                        }
                      }}
                      className={`group block bg-white border border-trl-black/15 overflow-hidden transition-shadow duration-500 ${
                        isCenter
                          ? "shadow-[0_28px_70px_-18px_rgba(12,24,41,0.28)]"
                          : "shadow-[0_14px_34px_-12px_rgba(12,24,41,0.18)]"
                      }`}
                    >
                      {/* Top Clean Image */}
                      <div className={`relative w-full h-[210px] sm:h-[250px] lg:h-[270px] overflow-hidden ${tile.bg}`}>
                        <Image
                          src={img}
                          alt={cat.name}
                          fill
                          unoptimized
                          loading="eager"
                          sizes="(max-width: 640px) 290px, 400px"
                          className={`object-cover object-center transition-transform duration-700 ${
                            isCenter ? "group-hover:scale-105" : ""
                          }`}
                        />
                        {!isCenter && (
                          <div className="absolute inset-0 bg-trl-navy/10 transition-opacity duration-300 group-hover:opacity-0" />
                        )}
                      </div>

                      {/* Bottom Content Panel */}
                      <div
                        className={`p-5 sm:p-7 transition-colors duration-300 ${
                          isCenter ? "bg-white" : "bg-[#F4F5F7]"
                        }`}
                      >
                        <h3 className="font-display text-2xl sm:text-[28px] font-normal tracking-[-0.02em] text-trl-black leading-tight">
                          {cat.name}
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-[13.5px] text-trl-muted leading-relaxed line-clamp-3 min-h-[54px]">
                          {tile.description}
                        </p>
                        <div className="mt-5">
                          <span className="inline-flex items-center justify-center bg-trl-black group-hover:bg-trl-tealDark text-white font-ui text-[11px] font-semibold uppercase tracking-[0.1em] px-5 py-3 transition-colors">
                            See in details
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </section>

      {/* ===================================================================== */}
      {/* 6. DARK MIDNIGHT NAVY FEATURE BANNER (TSL CALCULATOR TOOL)            */}
      {/* ===================================================================== */}
      <section className="relative z-20 max-w-[1392px] mx-auto px-4 sm:px-6 py-4">
        <div className="trl-night-surface relative overflow-hidden rounded-3xl sm:rounded-[36px] p-5 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 shadow-[0_24px_60px_-24px_rgba(10,25,48,0.45)]">
          <div className="space-y-4 sm:space-y-5 max-w-2xl">
            <span className="font-ui inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-trl-teal text-[11px] font-semibold">
              <Calculator className="w-3.5 h-3.5" />
              Lab Calculator
            </span>
            <h2 className="font-display text-[28px] sm:text-5xl lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.05]">
              Dilution math, made effortless.
            </h2>
            <p className="text-[13.5px] sm:text-base text-white/70 max-w-xl leading-[1.6]">
              Run quick reconstitution ratios, concentration targets, and volumetric unit visuals
              right inside our interactive peptide tool.
            </p>
            <div className="pt-1">
              <Link
                href="/peptide-calculator"
                className="trl-pill inline-flex items-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft text-trl-navy px-7 py-3.5 text-sm font-semibold shadow-sm"
              >
                <span>Launch Tool</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="shrink-0 flex items-center justify-center sm:pr-6">
            <div className="flex items-end gap-4">
              {/* Layout-only placeholders — the real, continuously-traveling 3D vial
                  (VialJourney3D.tsx) is drawn on a fixed overlay above this card; these
                  exist only so that overlay can measure where to start the flight from. */}
              <div
                ref={banner1Ref}
                aria-hidden="true"
                className="h-28 sm:h-36 lg:h-40 w-16 sm:w-20"
              />
              <div
                ref={banner2Ref}
                aria-hidden="true"
                className="h-28 sm:h-36 lg:h-40 w-16 sm:w-20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 SCROLL-DRIVEN TSL VIAL BOX SHOWCASE (OPEN SECTION ABOVE BLOG) */}
      <section
        ref={boxSectionRef}
        className="relative bg-white pt-20 pb-10 sm:pt-24 sm:pb-14 lg:py-0 lg:h-[210vh] border-t border-trl-black/[0.05]"
      >
        <div className="lg:sticky lg:top-24 lg:min-h-[calc(100vh-6rem)] flex items-center">
          <div className="w-full max-w-[1392px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-center">
            {/* LEFT SIDE on desktop / BELOW BOX on mobile: Open Editorial Copy & Verified COA Highlights */}
            <div className="order-2 lg:order-1 lg:col-span-6 space-y-5 sm:space-y-6">
              <div className="space-y-2.5 sm:space-y-3">
                <span className="font-ui inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-trl-tealDark">
                  <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
                  Verified COA · Dual-Vial Kit
                </span>
                <h2 className="font-display text-[28px] sm:text-5xl lg:text-[52px] font-normal tracking-[-0.03em] leading-[1.05] text-trl-black">
                  Precision-packed, batch-verified.
                </h2>
                <p className="text-[13.5px] sm:text-base text-trl-muted leading-[1.6] max-w-lg">
                  Every True Science Lab dual-vial kit seats each compound in a custom molded tray,
                  vacuum-sealed and paired with a lot-matched Certificate of Analysis.
                </p>
              </div>

              {/* 3 Scroll-Synced Verification Steps */}
              <div className="space-y-3 pt-1">
                {[
                  {
                    num: "01",
                    title: "Verified COA",
                    detail: "Independent RP-HPLC purity (≥99%) & ESI-MS mass report per lot.",
                  },
                  {
                    num: "02",
                    title: "Automated Tray Seating",
                    detail: "BPC-157 & GLOW 10 mg vials seated with tamper-evident crimp seals.",
                  },
                  {
                    num: "03",
                    title: "Sealed & Ready for Dispatch",
                    detail: "Forest-teal protective sleeve closes over the tray for cold-chain transit.",
                  },
                ].map((item, idx) => {
                  const isActive = idx === activeBoxStage;
                  const isDone = idx <= activeBoxStage;
                  return (
                    <div
                      key={item.num}
                      className={`pl-4 border-l-2 transition-all duration-300 ${
                        isActive
                          ? "border-trl-tealDark opacity-100"
                          : isDone
                          ? "border-trl-navy/40 opacity-85"
                          : "border-trl-black/10 opacity-55"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-ui text-[11px] font-bold text-trl-tealDark tabular-nums">
                          {item.num}
                        </span>
                        <span className="text-sm font-semibold text-trl-black">{item.title}</span>
                      </div>
                      <p className="text-xs sm:text-[13.5px] text-trl-muted leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/certificates"
                  className="trl-pill inline-flex items-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-6 py-3 text-xs sm:text-[13px] font-semibold shadow-sm"
                >
                  <ShieldCheck className="w-4 h-4 text-trl-teal" />
                  <span>Verify Batch COA</span>
                </Link>
                <Link
                  href="/shop"
                  className="trl-pill inline-flex items-center gap-2 rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/60 text-trl-black px-6 py-3 text-xs sm:text-[13px] font-semibold"
                >
                  <span>Explore Compounds</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE on desktop / FIRST BELOW BANNER on mobile: 3D TSL Dual-Vial Box */}
            <div ref={boxVisualRef} className="order-1 lg:order-2 lg:col-span-6 relative flex items-center justify-center">
              <VialBox3DShowcase
                progress={boxProgress}
                onVialTargetsReady={handleVialTargetsReady}
              />

              {/* Scroll-Completed Verification Badge */}
              <motion.div
                style={{ opacity: badgeRevealOpacity, y: badgeRevealY }}
                className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-trl-black/85 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white shadow-lg whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-trl-teal shrink-0" />
                <span>COA Verified · 2 × 10 mg Sealed</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* The one continuous 3D vial journey: same two mesh objects, created once, visible
          from the calculator banner through landing in the box. */}
      <VialJourney3D
        progress={boxProgress}
        banner1Ref={banner1Ref}
        banner2Ref={banner2Ref}
        boxVisualRef={boxVisualRef}
        vialTargetFracRef={vialTargetFracRef}
      />

      {/* ===================================================================== */}
      {/* 7. RESEARCH JOURNAL                                                   */}
      {/* ===================================================================== */}
      {displayPosts.length > 0 && (
        <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="space-y-2">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Technical Notes
              </span>
              <h2 className="font-display text-[28px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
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

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {displayPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group shrink-0 w-[272px] sm:w-[310px] md:w-auto snap-start trl-card rounded-2xl sm:rounded-[24px] overflow-hidden flex flex-col hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] md:aspect-[16/10] bg-slate-100 overflow-hidden">
                  <Image
                    src={post.image || "/assets/blogs/hplc-autosampler-carousel.jpg"}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 272px, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between space-y-2.5 sm:space-y-3">
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs text-trl-muted">
                      <span className="font-ui font-semibold text-trl-tealDark">{post.tag}</span>
                      {post.readTime && <span>· {post.readTime}</span>}
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-trl-black leading-snug line-clamp-2 group-hover:text-trl-tealDark transition-colors">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-[13px] sm:text-sm text-trl-muted leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <span className="font-ui inline-flex items-center gap-1.5 text-xs font-semibold text-trl-black pt-0.5 sm:pt-1">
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
      {/* 7.5 MILITARY & FIRST RESPONDER DISCOUNT (TRL THEME)                   */}
      {/* ===================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="trl-wash-band rounded-3xl sm:rounded-[32px] p-5 sm:p-10 lg:p-12 border border-trl-black/[0.06] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Copy & CTA */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <span className="font-ui inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-trl-black/10 text-trl-tealDark text-xs font-semibold shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              Service Appreciation Program
            </span>

            <h2 className="font-display text-[28px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.03em] leading-[1.06] text-trl-black">
              20% off for military &amp; first responders.
            </h2>

            <p className="text-[13.5px] sm:text-base text-trl-muted leading-relaxed max-w-xl">
              We extend an exclusive 20% research discount to active-duty service members,
              veterans, reservists, law enforcement officers, firefighters, and EMTs. Submit quick
              ID verification and receive your single-use code by email.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "Active Duty & Veterans",
                "Law Enforcement & Fire",
                "EMS & First Responders",
              ].map((group) => (
                <span
                  key={group}
                  className="font-ui inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-trl-black/[0.08] text-xs font-medium text-trl-black"
                >
                  <Check className="w-3 h-3 text-emerald-700 stroke-[2.5]" />
                  {group}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/military-discount"
                className="trl-pill inline-flex items-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-7 py-3.5 text-sm font-semibold shadow-sm"
              >
                <span>Verify &amp; Claim 20% Off</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/military-discount"
                className="text-sm font-semibold text-trl-tealDark hover:underline underline-offset-4 px-2"
              >
                How verification works &rarr;
              </Link>
            </div>
          </div>

          {/* Right Framed Military Photo + Midnight-Navy Glass Overlay Bar */}
          <div className="lg:col-span-5">
            <div className="trl-card rounded-[28px] p-2.5 sm:p-3 bg-white">
              <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-trl-navy">
                <Image
                  src="/assets/brand/service-appreciation-hero.jpg"
                  alt="US Military & First Responder Service Appreciation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A1930]/85 via-[#0A1930]/15 to-transparent"
                />
                <div className="absolute top-3 left-3 right-3 sm:top-3.5 sm:left-3.5 sm:right-3.5 flex items-center justify-between gap-2">
                  <span className="font-ui px-2.5 py-1 sm:px-3 rounded-full bg-trl-navy/85 backdrop-blur-md border border-white/15 text-trl-teal text-[10px] sm:text-[11px] font-semibold whitespace-nowrap">
                    Verified Service Pass
                  </span>
                  <span className="font-ui px-2.5 py-1 sm:px-3 rounded-full bg-white/90 text-trl-black text-[10px] sm:text-[11px] font-semibold shadow-2xs whitespace-nowrap">
                    24h Review
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-3.5 sm:left-3.5 sm:right-3.5 rounded-xl sm:rounded-2xl bg-[#0A1930]/80 backdrop-blur-md border border-white/15 px-3 py-2.5 sm:px-4 sm:py-3 text-white flex items-center justify-between gap-2 sm:gap-3">
                  <div>
                    <div className="font-display text-xl sm:text-3xl font-normal tracking-[-0.02em] leading-none">
                      20% Off
                    </div>
                    <span className="block text-[10px] sm:text-[11px] text-white/75 mt-1">
                      Photo ID upload · Emailed code
                    </span>
                  </div>
                  <span className="font-ui shrink-0 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-trl-teal text-trl-navy text-[10px] sm:text-[11px] font-semibold whitespace-nowrap">
                    Active &amp; Veterans
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. QUESTIONS — NUMBERED 2-COLUMN TRL ACCORDION                        */}
      {/* ===================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-10 sm:py-16 border-t border-trl-black/[0.06]">
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="space-y-1.5">
            <span className="font-ui block text-[11px] font-semibold uppercase tracking-[0.14em] text-trl-tealDark">
              Laboratory FAQ
            </span>
            <h2 className="font-display text-[28px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
              Common questions
            </h2>
          </div>
          <Link
            href="/faq"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-trl-black/10 bg-slate-50 hover:bg-trl-tealSoft text-xs sm:text-sm font-semibold text-trl-tealDark transition-colors whitespace-nowrap"
          >
            Full FAQ &rarr;
          </Link>
        </div>

        <FaqAccordionGrid faqs={displayFaqs} columns={2} defaultOpenIndex={0} />
      </section>

      {/* ===================================================================== */}
      {/* 8.5 CONTACT US SECTION (DIRECTLY BELOW FAQ)                           */}
      {/* ===================================================================== */}
      <section
        id="contact"
        className="max-w-[1392px] mx-auto px-4 sm:px-6 py-10 sm:py-16 border-t border-trl-black/[0.06] scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {/* Left: Heading + Direct Support Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5 sm:gap-6">
            <div className="space-y-2.5 sm:space-y-3">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Direct Support
              </span>
              <h2 className="font-display text-[28px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] leading-[1.06] text-trl-black">
                Connect with our lab desk.
              </h2>
              <p className="text-[13.5px] sm:text-base text-trl-muted leading-relaxed max-w-md">
                Need a batch certificate, shipping update, or bulk lab quote? Message us and our
                team will respond promptly.
              </p>
            </div>

            <div className="trl-night-surface rounded-2xl sm:rounded-[24px] p-5 sm:p-6 text-white space-y-4 sm:space-y-5 shadow-[0_18px_40px_-22px_rgba(10,25,48,0.45)]">
              <div className="space-y-1">
                <span className="font-ui block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-trl-teal">
                  Support Email
                </span>
                <a
                  href="mailto:orders@truesciencelab.com"
                  className="inline-flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-white hover:text-trl-teal transition-colors break-all"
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
          <div className="lg:col-span-7 trl-card rounded-3xl sm:rounded-[28px] p-5 sm:p-8 flex flex-col justify-center">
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
      <section ref={newsletterRef} className="max-w-[1392px] mx-auto px-4 sm:px-6 pb-20 pt-4">
        <div className="relative trl-wash-x rounded-3xl sm:rounded-[28px] p-5 sm:p-10 lg:p-12 border border-trl-black/[0.05] grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center overflow-hidden">
          <div className="lg:col-span-6 space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-normal tracking-[-0.03em] text-trl-black">
              Batch updates from True Science Lab
            </h2>
            <p className="text-sm sm:text-[15px] text-trl-muted leading-relaxed max-w-md">
              Fresh lot drops, new COA filings, and catalog additions sent sparingly. Never spam.
            </p>

            <div className="pt-3">
              {subState === "success" ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed to batch updates.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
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
                <p className="mt-2 text-xs text-red-600">
                  Could not subscribe right now. Please try again shortly.
                </p>
              )}
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-6 items-center justify-end h-full">
            {newsletterInView && (
              <>
                <TrlVial3D
                  compoundName="RETATRUTIDE"
                  dosage="10 mg"
                  autoRotateSpeed={0.45}
                  baseTiltZ={0.05}
                  className="flex-1 min-w-0 h-[240px]"
                />
                <TrlVial3D
                  compoundName="KLOW"
                  dosage="80 mg"
                  labelVariant="klow80"
                  autoRotateSpeed={0.45}
                  className="flex-1 min-w-0 h-[240px]"
                />
                <TrlVial3D
                  compoundName="GLOW"
                  dosage="70 mg"
                  labelVariant="glow70"
                  autoRotateSpeed={0.45}
                  baseTiltZ={-0.05}
                  className="flex-1 min-w-0 h-[240px]"
                />
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
