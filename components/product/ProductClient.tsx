"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ChevronRight,
  Clock,
  Copy,
  FileDown,
  FlaskConical,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Truck,
} from "lucide-react";
import { useCartStore } from "@/lib/cart/store";
import { useWishlistToggle } from "@/components/wishlist/useWishlistToggle";
import { getProductDisplayDetails } from "@/lib/shopCardProduct";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import PackPicker, { packSavingPercent, packVialCount } from "@/components/product/PackPicker";
import { resolveMediaUrl, type ShopProduct } from "@/lib/types/shop";
import { type ProductRelatedPost } from "@/lib/types/blog";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import { resolveProductImageUrl, hasFullBleedStudioPhotography } from "@/lib/products/productImage";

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
  const [selectedPack, setSelectedPack] = useState("1 Vial");
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [addedMessage, setAddedMessage] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<DossierTab>("overview");

  // Sizes and packs come only from the database, the same source checkout prices from.
  const displayDetails = getProductDisplayDetails(cardProduct, selectedDosage);
  const packVariants = cardProduct.variants.filter((v) => v.label === selectedDosage && v.pack);
  const packVariant = packVariants.find((v) => v.pack === selectedPack) ?? packVariants[0];
  const activePrice = packVariant
    ? packVariant.salePrice || packVariant.price
    : displayDetails.price;
  const packSaving = packVariant ? packSavingPercent(packVariant, packVariants) : 0;
  const activeSku = packVariant?.sku ?? displayDetails.variantSku;
  const onRequest = !(activePrice > 0);

  const resolvedCardImage = resolveProductImageUrl({
    name: cardProduct.name,
    slug: cardProduct.slug,
    dosage: selectedDosage,
    dbImageUrl: displayDetails.image || cardProduct.image,
  });

  const isBpc157 =
    (cardProduct.slug || "").toLowerCase().includes("bpc-157") ||
    (cardProduct.name || "").toLowerCase().includes("bpc-157");

  // Same image everywhere for a given product: whatever the shop card resolved to
  // (resolveProductImageUrl) is exactly what the product page shows too — no swap to a
  // different crop/version here.
  const activeImage = resolvedCardImage;
  const isFullSceneStudioShot = hasFullBleedStudioPhotography(cardProduct.name, cardProduct.slug, activeImage);

  const {
    isWishlisted,
    isPending: wishlistPending,
    toggle: toggleWishlist,
  } = useWishlistToggle({
    id: displayDetails.sku,
    aliases: [displayDetails.sku, cardProduct.id, cardProduct.slug],
    variantSku: activeSku,
    price: activePrice,
  });

  const galleryImages =
    !isBpc157 && displayDetails.galleryImages && displayDetails.galleryImages.length > 0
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
      activeSku,
      quantity,
      activePrice,
      packVariant ? `${selectedDosage} · ${packVariant.pack}` : selectedDosage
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

  // A certificate figure or file is needed before any purity or testing claim is shown.
  const hasCoa = coaPurity !== null || !!coaUrl;

  const dosageChoices =
    cardProduct.dosageOptions && cardProduct.dosageOptions.length > 0
      ? cardProduct.dosageOptions
      : [selectedDosage];

  const combinedFaqs =
    product.faqs && product.faqs.length > 0 ? product.faqs : PRODUCT_TEN_FAQS;

  return (
    <main className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans">
      <div className="trl-wash-page -mt-[68px] sm:-mt-[84px] pt-[96px] sm:pt-[124px] pb-6">
        <div className="px-4 sm:px-6 max-w-[1320px] mx-auto">
        {/* ===================================================================== */}
        {/* 1. CLEAN BREADCRUMB BAR                                               */}
        {/* ===================================================================== */}
        <header className="mb-5 sm:mb-7">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-trl-muted"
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
        {/* 2. REFERENCE-STYLE 60/40 SPLIT PRODUCT HERO                           */}
        {/* ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-5 lg:gap-6 items-stretch">
          {/* LEFT COLUMN: Pure White Rounded Studio Stage + RUO Footnote */}
          <div className="flex flex-col">
            <div
              className="relative w-full flex-1 min-h-[360px] sm:min-h-[420px] lg:min-h-[470px] trl-card rounded-[26px] overflow-hidden group flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(ellipse 36% 42% at 50% 55%, rgba(150,158,185,0.42) 0%, rgba(150,158,185,0.18) 50%, rgba(255,255,255,0) 78%), #FAFAFD",
              }}
            >
              {hasCoa && (
              <span className="font-ui absolute top-5 left-5 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-trl-navy text-white text-[11px] font-semibold shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
                {coaPurity !== null ? `${coaPurity}% Purity` : "≥99% HPLC"}
              </span>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[6%] sm:bottom-[7%] left-1/2 -translate-x-1/2 w-44 sm:w-56 h-8 sm:h-10 rounded-full blur-xl opacity-90"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(16, 28, 56, 0.42) 0%, rgba(16, 28, 56, 0.16) 55%, rgba(16, 28, 56, 0) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[8.5%] sm:bottom-[9.5%] left-1/2 -translate-x-1/2 w-28 sm:w-36 h-3.5 rounded-full bg-[#101C38]/24 blur-md"
              />
              <Image
                src={currentMainImage}
                alt={cardProduct.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 640px"
                className={
                  isFullSceneStudioShot && currentMainImage === activeImage
                    ? "object-cover object-[74%_center] group-hover:scale-[1.03] transition-transform duration-500"
                    : `object-contain py-10 sm:py-12 px-8 group-hover:scale-[1.03] transition-transform duration-500 ${
                        currentMainImage.endsWith("-cutout.png") ? "" : "mix-blend-multiply"
                      }`
                }
              />
            </div>

            <p className="mt-2.5 px-1 text-[11px] text-trl-muted leading-snug">
              <strong className="font-semibold text-trl-black">For research use only.</strong> This compound is not FDA approved and is supplied strictly for in-vitro laboratory evaluation.
            </p>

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

          {/* RIGHT COLUMN: Reference-Style Clean White Buy Box */}
          <div className="bg-white trl-card rounded-[26px] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="font-display font-normal text-2xl sm:text-3xl lg:text-[34px] tracking-[-0.03em] text-trl-black leading-[1.08]">
                    {cardProduct.name}
                  </h1>
                  <p className="mt-0.5 text-xs text-trl-muted">
                    Research use only
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleWishlist()}
                    disabled={wishlistPending}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      isWishlisted
                        ? "border-red-500 bg-red-50 text-red-600"
                        : "border-trl-black/10 bg-white text-trl-muted hover:text-trl-black"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label="Share product link"
                    className="inline-flex items-center gap-1.5 rounded-full border border-trl-black/10 bg-white hover:bg-slate-50 h-9 px-3 text-[11px] font-medium text-trl-muted transition-colors cursor-pointer"
                  >
                    <Copy className="w-3 h-3 text-trl-tealDark" />
                    <span>{copiedLink ? "Copied" : "Share"}</span>
                  </button>
                </div>
              </div>

              {/* Strength / Vial Size Selector Pills */}
              {dosageChoices.length > 0 && !(dosageChoices.length === 1 && dosageChoices[0] === "Standard") && (
                <div className="mt-4">
                  <p id="vial-size-label" className="text-[13px] font-semibold text-trl-black">
                    Vial size
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="vial-size-label">
                    {dosageChoices.map((dosage: string) => {
                      const active = selectedDosage === dosage;
                      return (
                        <button
                          key={dosage}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedDosage(dosage)}
                          className={`font-ui px-4 py-1.5 rounded-full border text-xs font-semibold uppercase transition-colors cursor-pointer ${
                            active
                              ? "border-trl-black bg-trl-black text-white"
                              : "border-trl-black/15 bg-white text-trl-black hover:border-trl-black/40"
                          }`}
                        >
                          {dosage}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {packVariants.length > 1 && !onRequest && (
                <PackPicker packs={packVariants} activeSku={activeSku} onSelect={setSelectedPack} />
              )}

              {/* Prominent Price */}
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-sans text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-trl-black tabular-nums leading-none">
                  {onRequest ? "Contact us for price" : `$${activePrice.toFixed(2)}`}
                </span>
                {packVariant && packSaving > 0 && (
                  <span className="text-[13px] font-semibold text-trl-tealDark">
                    {packVialCount(packVariant)} vials, {packSaving}% less than buying singly
                  </span>
                )}
              </div>

              {/* Soft Mint Feature Strip (Reference Green Box) */}
              {hasCoa && (
              <div className="mt-3.5 rounded-2xl bg-[#E8F8ED] px-4 py-2.5">
                <div className="text-[14px] font-bold text-[#15803D]">
                  {coaPurity !== null ? `${coaPurity}% Verified Purity` : "≥99.0% HPLC Verified"}
                </div>
                <div className="mt-0.5 text-[11.5px] text-trl-black/80">
                  Lyophilized Type-1 borosilicate vial · Batch COA tracked
                </div>
              </div>
              )}

              {/* QTY Stepper + Full-Width Black Pill CTA */}
              <div className="mt-4 flex items-center gap-2.5">
                <div className="inline-flex items-center rounded-full border border-trl-black/12 bg-white h-11 px-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-full flex items-center justify-center text-trl-muted hover:text-trl-black cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-trl-black tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-8 h-full flex items-center justify-center text-trl-muted hover:text-trl-black cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {onRequest ? (
                  <Link
                    href="/contact-us"
                    className="trl-pill flex-1 h-11 px-5 rounded-full text-[13px] font-semibold inline-flex items-center justify-center bg-trl-black text-white hover:bg-trl-navy"
                  >
                    Contact us to order
                  </Link>
                ) : (
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`trl-pill flex-1 h-11 px-5 rounded-full text-[13px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer ${
                    addedMessage
                      ? "bg-trl-tealDark text-white"
                      : "bg-trl-black text-white hover:bg-trl-navy"
                  }`}
                >
                  {addedMessage ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added</span>
                    </>
                  ) : (
                    <span>Add to cart &nbsp;${(activePrice * quantity).toFixed(2)}</span>
                  )}
                </button>
                )}
              </div>

              {/* Reference-Style 2-Column Bordered Purity & Lot Card */}
              {hasCoa && (
              <a
                href="#qc-verification"
                className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl border border-trl-black/10 bg-white hover:bg-slate-50/70 px-3.5 py-2.5 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="pr-3.5 border-r border-trl-black/10 shrink-0 text-center">
                    <div className="font-sans text-lg font-bold text-trl-black leading-none tabular-nums">
                      {coaPurity !== null ? `${coaPurity}%` : "≥99%"}
                    </div>
                    <div className="text-[10.5px] text-trl-muted mt-0.5">purity</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-semibold text-trl-black truncate">
                      RP-HPLC &amp; ESI-MS verified
                    </div>
                    <div className="text-[11px] text-trl-muted truncate">
                      {coaBatchNumber ? `Shipping now: lot ${coaBatchNumber}` : "Lot-matched Certificate of Analysis"}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-trl-muted group-hover:translate-x-0.5 group-hover:text-trl-black transition-all shrink-0" />
              </a>
              )}

              {/* 3-Line Shipping & Handling Micro-List */}
              <div className="mt-4 space-y-1.5 text-[11.5px] text-trl-black/85">
                <div className="flex items-center gap-2.5">
                  <Truck className="w-3.5 h-3.5 text-trl-muted shrink-0" />
                  <span>
                    <strong className="font-semibold text-trl-black">Free shipping over $300</strong>{" "}
                    <span className="text-trl-muted">· Tracked US dispatch</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-trl-muted shrink-0" />
                  <span>Cold-chain insulated protective packaging</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-3.5 h-3.5 text-trl-muted shrink-0" />
                  <span>Stored at -20°C prior to dispatch</span>
                </div>
              </div>
            </div>

            {/* Monochrome Payment Strip */}
            <div className="mt-4 pt-3 flex flex-wrap items-center gap-2 text-[10px] font-bold text-trl-black/75">
              <span className="tracking-wider">VISA</span>
              <span className="px-1.5 py-0.5 rounded bg-trl-black/80 text-white text-[9px] tracking-tight">AMEX</span>
              <span className="px-2 py-0.5 rounded border border-trl-black/20 text-trl-black/80">Apple Pay</span>
              <span className="text-trl-black/80">G Pay</span>
            </div>
          </div>
        </div>
        </div>
      </div>

      <div className="pb-16 sm:pb-20 px-4 sm:px-6 max-w-[1392px] mx-auto">

        {/* ===================================================================== */}
        {/* 2.5 VISIBLE QC & LOT VERIFICATION PANEL (PASTEL + MIDNIGHT NAVY)      */}
        {/* ===================================================================== */}
        {hasCoa && (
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
        )}

        {/* ===================================================================== */}
        {/* 3. ROUNDED TABBED DOSSIER                                             */}
        {/* ===================================================================== */}
        <section className="mt-12 sm:mt-16">
          <div className="flex flex-wrap gap-2 mb-4">
            {(
              [
                { id: "overview", label: "Description" },
                ...(hasCoa ? [{ id: "analytical" as const, label: "Analytical & COA" }] : []),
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
                        alt={`${item.name} research vial`}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className={
                          hasFullBleedStudioPhotography(item.name, item.slug, item.image)
                            ? "object-cover object-[74%_center] group-hover:scale-105 transition-transform duration-500"
                            : "object-contain p-3 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                        }
                      />
                    </div>
                  </Link>

                  {/* Bottom Price + Subtle Purity Tag */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-medium text-gray-600">
                      {item.price > 0 ? `$${item.price.toFixed(2)}` : "Contact for price"}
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
    </main>
  );
}
