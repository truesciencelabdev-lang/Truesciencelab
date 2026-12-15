import type { NavCategory } from "@/components/nav/SiteNav";

/**
 * Static nav categories for design-preview mode only.
 *
 * `components/nav/SiteHeader.tsx` normally builds the mega-menu from the
 * `categories` and `products` collections. With no database configured it would
 * hand `SiteNav` an empty array, and the mega-menu — a primary design surface —
 * would collapse to nothing, making it impossible to lay out or restyle.
 *
 * This is placeholder SHAPE, not business data: enough rows and columns to
 * exercise the menu's layout, hover states and responsive breakpoints. The
 * names mirror category and compound names already present elsewhere in the
 * repository so the preview matches the rest of the current design, and the
 * prices are round placeholders rather than any real price list.
 *
 * Used ONLY when `IS_DESIGN_PREVIEW` is true (development with no
 * `PAYLOAD_SECRET`). It is never imported on a production path and never
 * substitutes for a real query once the backend is configured. Expect to delete
 * this file, or let it fall out of use, after the redesign lands.
 */
export const PREVIEW_NAV_CATEGORIES: NavCategory[] = [
  {
    id: "preview-glp-1-metabolic",
    name: "GLP-1 & Metabolic",
    slug: "glp-1-metabolic-research-compounds",
    products: [
      { name: "Semaglutide", slug: "semaglutide", image: "/placeholder-product.svg", price: 60 },
      { name: "Tirzepatide", slug: "glp-1trz", image: "/placeholder-product.svg", price: 80 },
      { name: "Retatrutide", slug: "glp-3rta", image: "/placeholder-product.svg", price: 100 },
    ],
  },
  {
    id: "preview-healing-recovery",
    name: "Healing & Recovery",
    slug: "healing-recovery-research-compounds",
    products: [
      { name: "BPC-157", slug: "bpc-157", image: "/placeholder-product.svg", price: 40 },
      { name: "TB-500", slug: "tb-500", image: "/placeholder-product.svg", price: 50 },
      { name: "KPV", slug: "kpv", image: "/placeholder-product.svg", price: 45 },
    ],
  },
  {
    id: "preview-longevity",
    name: "Longevity & Anti-Aging",
    slug: "longevity-research-compounds",
    products: [
      { name: "Epitalon", slug: "epitalon", image: "/placeholder-product.svg", price: 55 },
      { name: "NAD+", slug: "nad", image: "/placeholder-product.svg", price: 70 },
      { name: "MOTS-C", slug: "mots-c", image: "/placeholder-product.svg", price: 65 },
    ],
  },
  {
    id: "preview-cognitive",
    name: "Cognitive & Nootropic",
    slug: "cognitive-nootropic-research-compounds",
    products: [
      { name: "Semax", slug: "semax", image: "/placeholder-product.svg", price: 45 },
      { name: "Selank", slug: "selank", image: "/placeholder-product.svg", price: 45 },
      { name: "Dihexa", slug: "dihexa", image: "/placeholder-product.svg", price: 90 },
    ],
  },
  {
    id: "preview-growth-hormone",
    name: "Growth Hormone Secretagogue",
    slug: "growth-hormone-secretagogue-research-compounds",
    products: [
      { name: "Ipamorelin", slug: "ipamorelin", image: "/placeholder-product.svg", price: 40 },
      { name: "CJC-1295", slug: "cjc-1295-no-dac", image: "/placeholder-product.svg", price: 50 },
      { name: "Sermorelin", slug: "sermorelin", image: "/placeholder-product.svg", price: 55 },
    ],
  },
  {
    id: "preview-cosmetic-skin",
    name: "Cosmetic & Skin",
    slug: "cosmetic-skin-research-compounds",
    products: [
      { name: "GHK-Cu", slug: "ghk-cu", image: "/placeholder-product.svg", price: 45 },
      { name: "SNAP-8", slug: "snap-8", image: "/placeholder-product.svg", price: 50 },
      { name: "Glutathione", slug: "glutathione", image: "/placeholder-product.svg", price: 40 },
    ],
  },
];
