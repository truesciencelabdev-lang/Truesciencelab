"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  Box,
  Check,
  Copy,
  FileDown,
  FlaskConical,
  Heart,
  Image as ImageIcon,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  X,
  ZoomIn,
} from "lucide-react";

const TrlVial3D = dynamic(() => import("@/components/three/TrlVial3D"), {
  ssr: false,
});
import { useCartStore } from "@/lib/cart/store";
import { useWishlistToggle } from "@/components/wishlist/useWishlistToggle";
import { getProductDisplayDetails, getMultiVariantConfig } from "@/lib/shopCardProduct";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import { resolveMediaUrl, type ShopProduct } from "@/lib/types/shop";
import { type ProductRelatedPost } from "@/lib/types/blog";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import { resolveProductImageUrl } from "@/lib/products/productImage";

function DossierProse({ text }: { text?: string | null }) {
  const paragraphs = (text ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

const PRODUCT_TEN_FAQS = [
  {
    question: "How should this lyophilized peptide be stored upon arrival?",
    answer:
      "Store the sealed, lyophilized vial in a laboratory freezer at -20°C (or -80°C for long-term archival stability), protected from light and moisture. In its solid lyophilized state, the peptide sequence remains stable for up to 24–36 months.",
  },
  {
    question: "What is the recommended reconstitution procedure for in-vitro assays?",
    answer:
      "Allow the vial to equilibrate to room temperature (approx. 20–30 minutes) prior to reconstitution to avoid condensation. Introduce sterile bacteriostatic water gently along the inside glass wall. Swirl smoothly until fully dissolved; avoid vigorous vortexing to prevent mechanical shear of the peptide sequence.",
  },
  {
    question: "How long does the reconstituted peptide solution remain viable?",
    answer:
      "Once reconstituted with bacteriostatic water, store the vial refrigerated at 2°C to 8°C. For optimal analytical fidelity, solutions should be utilized within 21 to 28 days. Avoid repeated freeze-thaw cycles.",
  },
  {
    question: "What analytical testing confirms the purity of this batch?",
    answer:
      "Analytical documentation is published per lot on our Certificates page when a certificate is available for a product. Where no certificate is listed for this product, no testing results have been published for it.",
  },
  {
    question: "What is the guaranteed analytical purity threshold?",
    answer:
      "True Science Lab guarantees a minimum analytical purity threshold of ≥99.0%. Where a lot-specific certificate has been published for a product, the figure recorded on that certificate is shown on the product page.",
  },
  {
    question: "Is a lot-specific Certificate of Analysis (COA) accessible?",
    answer:
      "Each vial label displays a lot number. Where a certificate has been published for a product, it can be viewed and downloaded from our Certificates page (/certificates).",
  },
  {
    question: "Is this compound approved for human, clinical, or veterinary use?",
    answer:
      "No. All peptide formulations provided by True Science Lab are strictly synthesized for laboratory research, in-vitro investigations, cell culture assays, and analytical calibration only. They are not intended for diagnostic, clinical, therapeutic, or in-vivo administration.",
  },
  {
    question: "What does the stated vial dosage (mg) represent?",
    answer:
      "The indicated quantity (e.g., 5mg, 10mg) represents the net peptide content. The lyophilized powder cake may include trace counter-ions and analytical lyophilization stabilizers to protect peptide integrity during vacuum sealing.",
  },
  {
    question: "What temperature-control measures are used during transit?",
    answer:
      "Orders ship directly from our United States laboratory facility in insulated protective packaging with cold-packs. Lyophilized peptides possess high solid-state thermodynamic stability during domestic transit.",
  },
  {
    question: "Are volume discounts and institutional purchase orders supported?",
    answer:
      "Yes. We partner with academic departments, biotechnology firms, and contract research organizations (CROs). For volume quotes, custom lot reservations, and institutional invoicing, contact our institutional support desk at orders@truesciencelab.com.",
  },
];

type DossierTab = "overview" | "analytical" | "storage" | "compliance" | "reviews";

export default function ProductClient({
  product,
  cardProduct,
  relatedProducts,
  reviewsSlot,
}: {
  product: ShopProduct;
  cardProduct: ShopMockProduct;
  relatedProducts: ShopMockProduct[];
  relatedPosts?: ProductRelatedPost[];
  reviewsSlot?: React.ReactNode;
}) {
  const addItem = useCartStore((state) => state.addItem);

  const [selectedDosage, setSelectedDosage] = useState(
    cardProduct.dosageOptions && cardProduct.dosageOptions.length > 0
      ? cardProduct.dosageOptions[0]
      : "Standard"
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [addedMessage, setAddedMessage] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<DossierTab>("overview");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [view3D, setView3D] = useState(false);

  const mvConfig = getMultiVariantConfig(cardProduct.slug || cardProduct.name);
  const displayDetails = getProductDisplayDetails(cardProduct, selectedDosage);
  const activePrice = displayDetails.price;

  const activeImage = resolveProductImageUrl({
    name: cardProduct.name,
    slug: cardProduct.slug,
    dosage: selectedDosage,
    dbImageUrl: displayDetails.image || cardProduct.image,
  });

  const {
    isWishlisted,
    isPending: wishlistPending,
    toggle: toggleWishlist,
  } = useWishlistToggle({
    id: displayDetails.sku,
    aliases: [displayDetails.sku, cardProduct.id, cardProduct.slug],
    variantSku: displayDetails.variantSku,
    price: activePrice,
  });

  const galleryImages =
    displayDetails.galleryImages && displayDetails.galleryImages.length > 0
      ? displayDetails.galleryImages
      : [activeImage];

  const currentMainImage = galleryImages[selectedImageIndex] || activeImage;

  const handleAddToCart = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    addItem(
      {
        id: displayDetails.sku,
        name: cardProduct.name,
        imageUrl: activeImage,
        slug: cardProduct.slug,
      },
      displayDetails.variantSku,
      quantity,
      activePrice,
      selectedDosage
    );
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2000);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    }
  };

  const coaUrl = resolveMediaUrl(product.coaFile);
  const coaBatchNumber =
    typeof product.coaBatchNumber === "string" && product.coaBatchNumber.trim().length > 0
      ? product.coaBatchNumber.trim()
      : null;
  const coaPurity = typeof product.coaPurity === "number" ? product.coaPurity : null;

  const dossierDetails = {
    detailsTitle: product.productDetailsTitle || "Product Details & Characterization",
    detailsContent:
      product.productDetailsDescription ||
      `Every batch of ${cardProduct.name} is synthesized via automated solid-phase peptide synthesis (SPPS) and lyophilized under high-vacuum cryogenic conditions. The compound is hermetically sealed in Type-1 borosilicate glass vials with PTFE-coated butyl stoppers to eliminate moisture permeability. Each vial features a printed lot identifier for complete analytical traceability.`,
    researchContent:
      product.researchFocusDescription ||
      `This compound is synthesized strictly for in-vitro biochemical assays, receptor kinetics, cell culture investigations, and cellular pathway characterization. It is not for human or animal consumption. Researchers should observe standard institutional biosafety Level 1/2 protocols.`,
    qualityContent:
      product.qualityPurityDescription ||
      `Where a lot-specific Certificate of Analysis has been published for this product, it is available from the Certificates page and any purity figure shown here is taken from that certificate. Where no certificate is published, no analytical results are claimed for this lot.`,
    complianceContent:
      product.complianceNoticeDescription ||
      `For Laboratory Research Use Only (RUO). This product is not a drug, cosmetic, food, or medical device and has not been evaluated by the United States Food and Drug Administration (FDA). Sale is restricted strictly to qualified laboratories, researchers, and scientific institutions.`,
  };

  const dosageChoices =
    mvConfig && mvConfig.dosageOptions.length > 0
      ? mvConfig.dosageOptions
      : cardProduct.dosageOptions && cardProduct.dosageOptions.length > 0
      ? cardProduct.dosageOptions
      : [selectedDosage];

  const combinedFaqs =
    product.faqs && product.faqs.length > 0 ? product.faqs : PRODUCT_TEN_FAQS;

  return (
    <main className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans">
      <div className="pt-10 sm:pt-14 pb-16 sm:pb-20 px-4 sm:px-6 max-w-[1392px] mx-auto">
        {/* ===================================================================== */}
        {/* 1. CLEAN BREADCRUMB BAR                                               */}
        {/* ===================================================================== */}
        <header className="mb-6 sm:mb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-trl-black transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/shop" className="hover:text-trl-black transition-colors">
              Research Compounds
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-trl-black font-semibold">{cardProduct.name}</span>
          </nav>
        </header>

        {/* ===================================================================== */}
        {/* 2. 60/40 SPLIT PRODUCT HERO                                           */}
        {/* ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Rounded Studio Card + Thumbnail Strip */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-square trl-card rounded-[32px] overflow-hidden group">
              <div className="absolute inset-0 trl-wash-page opacity-60 pointer-events-none" />
              <span className="font-ui absolute top-5 left-5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-trl-navy/90 backdrop-blur-md text-white text-[10.5px] font-semibold shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
                {coaPurity !== null ? `${coaPurity}% Verified Purity` : "Research Grade · HPLC"}
              </span>
              {view3D ? (
                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                  <TrlVial3D
                    compoundName={cardProduct.name}
                    dosage={selectedDosage}
                    accentColor="#2EE6B8"
                    interactive
                    baseTiltZ={-0.08}
                    baseSpinY={-0.2}
                    className="w-full h-full"
                  />
                  <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 font-ui text-[11px] font-medium text-trl-muted bg-white/85 backdrop-blur-md px-3 py-1 rounded-full border border-trl-black/8 shadow-2xs">
                    Drag to rotate 3D vial
                  </span>
                </div>
              ) : (
                <Image
                  src={currentMainImage}
                  alt={cardProduct.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-contain p-8 sm:p-14 mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-500"
                />
              )}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setView3D((v) => !v)}
                  className={`font-ui h-9 px-3.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs ${
                    view3D
                      ? "bg-trl-black text-white border-trl-black"
                      : "bg-white/95 text-trl-black border-trl-black/10 hover:bg-trl-tealSoft"
                  }`}
                >
                  {view3D ? <ImageIcon className="w-3.5 h-3.5" /> : <Box className="w-3.5 h-3.5" />}
                  <span>{view3D ? "Photo" : "3D View"}</span>
                </button>
                {!view3D && (
                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label="Zoom product image"
                    className="w-9 h-9 bg-white/90 border border-trl-black/10 text-trl-black flex items-center justify-center rounded-full hover:bg-trl-black hover:text-white transition-colors cursor-pointer shadow-2xs"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {galleryImages.length > 1 && (
              <div className="mt-3 sm:mt-4 grid grid-cols-3 gap-2.5 sm:gap-3.5">
                {galleryImages.slice(0, 3).map((img, idx) => {
                  const isSelected = selectedImageIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative aspect-square bg-white rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                        isSelected
                          ? "border-trl-black opacity-100 shadow-2xs"
                          : "border-trl-black/8 opacity-80 hover:opacity-100 hover:border-trl-teal"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${cardProduct.name} view ${idx + 1}`}
                        fill
                        sizes="180px"
                        className="object-contain p-3 mix-blend-multiply"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Rounded White Purchase Card */}
          <div className="lg:col-span-5 trl-card rounded-[32px] p-6 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-trl-tealDark">
                Research Use Only
              </span>
              {coaBatchNumber && (
                <span className="text-[11px] font-mono text-slate-500">
                  Lot {coaBatchNumber}
                </span>
              )}
            </div>

            <h1 className="mt-2 font-display font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.03em] text-trl-black leading-[1.08]">
              {cardProduct.name}
            </h1>

            {/* Price & Purity */}
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-extrabold text-trl-black">
                ${activePrice.toFixed(2)}
              </span>
              {coaPurity !== null && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  {coaPurity}% Purity
                </span>
              )}
            </div>

            {/* Short Description */}
            <p className="mt-4 pb-5 border-b border-slate-100 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {cardProduct.description ||
                product.description ||
                `${cardProduct.name} synthesized via solid-phase peptide synthesis and lyophilized for high-precision in-vitro laboratory research.`}
            </p>

            {/* Dosage / Strength Selector Pills */}
            {dosageChoices.length > 0 && !(dosageChoices.length === 1 && dosageChoices[0] === "Standard") && (
              <div className="mt-5">
                <span className="block text-xs font-semibold text-slate-700 mb-2.5">
                  Strength / Vial Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {dosageChoices.map((dosage: string) => {
                    const active = selectedDosage === dosage;
                    return (
                      <button
                        key={dosage}
                        type="button"
                        onClick={() => setSelectedDosage(dosage)}
                        className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "border-trl-black bg-trl-black text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-trl-black/40"
                        }`}
                      >
                        {dosage}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* QTY Stepper + Primary Pill CTA + Wishlist */}
            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 h-11 px-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-full flex items-center justify-center text-slate-500 hover:text-trl-black cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold text-trl-black">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-full flex items-center justify-center text-slate-500 hover:text-trl-black cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 h-11 px-6 rounded-full transition-colors text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer ${
                  addedMessage
                    ? "bg-trl-tealDark text-white"
                    : "bg-trl-black text-white hover:bg-trl-tealDark"
                }`}
              >
                {addedMessage ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart · ${(activePrice * quantity).toFixed(2)}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist()}
                disabled={wishlistPending}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  isWishlisted
                    ? "border-red-500 bg-red-50 text-red-600"
                    : "border-slate-200 bg-white text-trl-black hover:border-trl-black/40"
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Clickable COA Summary Row */}
            <a
              href="#qc-verification"
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-slate-50 hover:bg-trl-tealSoft/60 border border-slate-200/80 px-4 py-3 text-xs transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="font-semibold text-trl-black truncate">
                  {coaPurity !== null ? `${coaPurity}% purity · ` : "Batch tested · "}
                  {coaBatchNumber ? `Lot ${coaBatchNumber}` : "RP-HPLC & ESI-MS"}
                </span>
              </div>
              <span className="font-ui text-[11px] font-semibold text-trl-tealDark shrink-0">View QC &darr;</span>
            </a>

            {/* Minimal Spec & Share Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-600">
                <FlaskConical className="w-3 h-3 text-trl-tealDark" />
                Lyophilized Vial
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-600">
                <Snowflake className="w-3 h-3 text-trl-tealDark" />
                Cold-Chain US
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white hover:border-trl-tealDark px-3 py-1 text-[11px] text-slate-600 transition-colors cursor-pointer"
              >
                <Copy className="w-3 h-3 text-trl-tealDark" />
                {copiedLink ? "Copied" : "Share"}
              </button>
            </div>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* 2.5 VISIBLE QC & LOT VERIFICATION PANEL (PASTEL + MIDNIGHT NAVY)      */}
        {/* ===================================================================== */}
        <section
          id="qc-verification"
          className="mt-12 sm:mt-16 rounded-[32px] trl-wash-band p-6 sm:p-10 border border-trl-black/[0.05] scroll-mt-28"
        >
          <div className="mb-6 sm:mb-8 max-w-2xl">
            <span className="font-ui inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              Analytical Verification
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black leading-[1.08]">
              Lot documentation, upfront.
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-trl-muted leading-relaxed">
              Every published lot is matched to its Certificate of Analysis for purity, identity, and cold-chain traceability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Dark Midnight Navy Summary Card */}
            <div className="lg:col-span-5 trl-night-surface text-white rounded-[24px] p-6 sm:p-7 flex flex-col justify-between shadow-[0_18px_40px_-20px_rgba(10,25,48,0.45)]">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-white/65">
                  <span className="font-ui font-semibold text-white/90">Batch Purity Summary</span>
                  <span className="font-ui px-2.5 py-0.5 rounded-full bg-white/10 text-trl-teal text-[10px] font-semibold">
                    {coaUrl ? "COA Published" : "Lot Tracked"}
                  </span>
                </div>

                <div className="mt-5 font-display text-5xl sm:text-6xl font-semibold tracking-[-0.03em] tabular-nums leading-none">
                  {coaPurity !== null ? `${coaPurity}%` : "≥99%"}
                </div>
                <p className="mt-2 text-xs text-white/65">
                  {coaPurity !== null
                    ? "Recorded purity from the published lot Certificate of Analysis."
                    : "Internal release threshold verified prior to cold-chain sealing."}
                </p>

                <div className="mt-6 pt-5 border-t border-white/12 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="block text-white/50 text-[11px]">Lot / Batch</span>
                    <span className="mt-1 block font-semibold text-white tabular-nums">
                      {coaBatchNumber || "Printed on vial"}
                    </span>
                  </div>
                  <div>
                    <span className="block text-white/50 text-[11px]">Strength</span>
                    <span className="mt-1 block font-semibold text-white">{selectedDosage}</span>
                  </div>
                  <div>
                    <span className="block text-white/50 text-[11px]">Format</span>
                    <span className="mt-1 block font-semibold text-white">Lyophilized cake</span>
                  </div>
                  <div>
                    <span className="block text-white/50 text-[11px]">Storage</span>
                    <span className="mt-1 block font-semibold text-white">-20°C sealed</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {coaUrl ? (
                  <a
                    href={coaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="trl-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-trl-tealSoft text-trl-navy text-xs font-semibold shadow-sm"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>View Certificate PDF</span>
                  </a>
                ) : (
                  <Link
                    href={`/certificates?q=${encodeURIComponent(cardProduct.name)}`}
                    className="trl-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-trl-tealSoft text-trl-navy text-xs font-semibold shadow-sm"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Browse Certificates</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Clean White QC Assay Matrix */}
            <div className="lg:col-span-7 trl-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-trl-black/[0.08]">
                  <h3 className="font-display text-lg font-semibold text-trl-black">
                    Standard Release Checks
                  </h3>
                  <span className="font-ui inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                    Method Documented
                  </span>
                </div>

                <div className="mt-2 divide-y divide-trl-black/[0.06]">
                  {[
                    { test: "Purity Profile", method: "RP-HPLC", status: coaPurity !== null ? `${coaPurity}%` : "≥99.0% spec" },
                    { test: "Molecular Identity", method: "ESI-MS / LC-MS", status: "Lot matched" },
                    { test: "Vial Appearance", method: "Visual Inspection", status: "Lyophilized white cake" },
                    { test: "Container Closure", method: "Type-1 Borosilicate", status: "Vacuum sealed" },
                    { test: "Traceability", method: "Label Lot ID", status: coaBatchNumber || "Online portal" },
                    { test: "Use Classification", method: "Compliance", status: "Laboratory RUO only" },
                  ].map((row) => (
                    <div
                      key={row.test}
                      className="py-3 flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-semibold text-trl-black">{row.test}</span>
                        <span className="text-trl-muted text-xs">{row.method}</span>
                      </div>
                      <span className="font-ui inline-flex items-center gap-1 text-emerald-700 font-semibold text-xs tabular-nums">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 pt-4 border-t border-trl-black/[0.06] text-[11px] text-trl-muted leading-relaxed">
                Where no lot certificate is uploaded for a product, no analytical result is claimed for that lot. Verify active PDFs in the{" "}
                <Link href="/certificates" className="text-trl-black underline underline-offset-2 hover:text-trl-tealDark">
                  Certificates Portal
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 3. ROUNDED TABBED DOSSIER                                             */}
        {/* ===================================================================== */}
        <section className="mt-12 sm:mt-16">
          <div className="flex flex-wrap gap-2 mb-4">
            {(
              [
                { id: "overview", label: "Description" },
                { id: "analytical", label: "Analytical & COA" },
                { id: "storage", label: "Storage & Handling" },
                { id: "compliance", label: "Compliance" },
                { id: "reviews", label: "Reviews" },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-trl-black text-white shadow-2xs"
                      : "bg-white border border-trl-black/10 text-slate-600 hover:text-trl-black"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-trl-black/8 bg-white p-6 sm:p-8 text-sm sm:text-[15px] text-slate-600 leading-relaxed min-h-[160px] shadow-2xs">
            {activeTab === "overview" && (
              <div className="space-y-4">
                <DossierProse text={dossierDetails.detailsContent} />
                <DossierProse text={dossierDetails.researchContent} />
              </div>
            )}

            {activeTab === "analytical" && (
              <div className="space-y-5">
                <DossierProse text={dossierDetails.qualityContent} />
                <div className="p-4 bg-trl-black border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-white uppercase tracking-wider">
                      Batch Documentation
                    </div>
                    <div className="text-white/60">
                      {coaBatchNumber ? `Lot #${coaBatchNumber}` : "Lot number printed on vial"}
                      {coaPurity !== null ? ` · Purity ${coaPurity}%` : ""}
                    </div>
                  </div>
                  {coaUrl ? (
                    <a
                      href={coaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-trl-teal hover:bg-trl-tealDark text-trl-black hover:text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Download COA PDF</span>
                    </a>
                  ) : (
                    <Link
                      href="/certificates"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-trl-teal hover:bg-trl-tealDark text-trl-black hover:text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Verify Lot Online</span>
                    </Link>
                  )}
                </div>
              </div>
            )}

            {activeTab === "storage" && (
              <div className="space-y-3">
                <p>
                  Store sealed lyophilized vials at <strong>-20°C</strong> away from light and moisture upon receipt for long-term stability (24–36 months).
                </p>
                <p>
                  Before reconstitution, allow the vial to reach ambient room temperature for 20–30 minutes. Introduce bacteriostatic water gently down the glass wall and swirl smoothly without shaking. Store reconstituted solutions at <strong>2°C–8°C</strong> and use within 21–28 days.
                </p>
              </div>
            )}

            {activeTab === "compliance" && (
              <DossierProse text={dossierDetails.complianceContent} />
            )}

            {activeTab === "reviews" && (
              <div>
                {reviewsSlot || (
                  <p className="text-xs sm:text-sm text-gray-500">
                    Verified laboratory feedback and batch evaluation records.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 4. "YOU MAY ALSO LIKE" (REFERENCE 4-COLUMN CARD GRID)                 */}
        {/* ===================================================================== */}
        <section className="mt-16 sm:mt-20">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-trl-black mb-6">
            You May Also Like
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {relatedProducts.slice(0, 4).map((item, idx) => {
              const tint = ["bg-trl-tealSoft", "bg-[#F4F2EC]", "bg-[#EDF1F0]", "bg-[#F2ECE3]"][idx % 4];
              return (
                <div
                  key={item.id}
                  className="group relative bg-white border border-gray-200 rounded-2xl p-3 sm:p-4 flex flex-col justify-between transition-colors hover:border-trl-teal"
                >
                  {/* Top Title */}
                  <div>
                    <Link
                      href={`/product/${item.slug}`}
                      className="text-xs text-gray-600 hover:text-trl-black transition-colors line-clamp-1 block"
                    >
                      {item.name}
                    </Link>
                  </div>

                  {/* Centered Image */}
                  <Link href={`/product/${item.slug}`} className="block my-3">
                    <div className={`relative w-full aspect-square rounded-lg overflow-hidden ${tint}`}>
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-contain p-3 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>

                  {/* Bottom Price + Subtle Purity Tag */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-medium text-gray-600">
                      ${item.price.toFixed(2)}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-trl-tealSoft text-trl-tealDark text-[10px] font-semibold">
                      ≥99%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ======================================================================= */}
      {/* 5. FAQ & FOOTER                                                         */}
      {/* ======================================================================= */}
      <FAQSection
        title={
          <>
            Product FAQ,
            <br />
            Answered Clearly
          </>
        }
        faqs={combinedFaqs.slice(0, 10)}
      />

      <Footer />

      {/* ======================================================================= */}
      {/* LIGHTBOX MODAL FOR ZOOM BUTTON                                          */}
      {/* ======================================================================= */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl aspect-square bg-white overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-trl-black text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <Image
              src={currentMainImage}
              alt={cardProduct.name}
              fill
              sizes="640px"
              className="object-contain p-8"
            />
          </div>
        </div>
      )}
    </main>
  );
}
