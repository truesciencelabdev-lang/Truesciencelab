"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ADMIN_PREFIXES = ["/pb-console", "/admin"];

/**
 * Belt-and-suspenders alongside the `.table-wrap`/`.collection-list .table` fix in
 * globals.css: this clips our own outer document's x-overflow on admin routes so
 * nothing else nested under Payload's admin UI (which renders its own <html>/<body>
 * inside this project's shared root layout) can ever cause the whole page to scroll
 * sideways, even if some other wide element shows up later.
 *
 * Also resets the root font-size on admin routes, on both `html` and `body`. Payload's
 * own CSS sizes its entire UI off `html { font-size: 13px }` (see
 * @payloadcms/ui/dist/scss/vars.scss, $baseline-body-size), set inside its own
 * `@layer payload-default`. This project's globals.css sets `font-size: 18px` on BOTH
 * `html` and `body` for the marketing site, unlayered — which always wins over any
 * `@layer` rule regardless of layer order. Rem-based measurements only read `html`'s
 * font-size, but a plain element with no explicit font-size of its own (e.g. a bare
 * `<input>`) inherits its text size from the nearest ancestor that sets one, which is
 * `body` — so both must be reset, or admin text still renders 18px/13px ≈ 1.38x too
 * large even once `html` alone is fixed.
 */
export default function AdminOverflowFix() {
  const pathname = usePathname();
  const isAdminRoute = ADMIN_PREFIXES.some((prefix) => pathname?.startsWith(prefix));

  useEffect(() => {
    if (!isAdminRoute) return;
    const previousHtmlOverflowX = document.documentElement.style.overflowX;
    const previousBodyOverflowX = document.body.style.overflowX;
    const previousHtmlFontSize = document.documentElement.style.fontSize;
    const previousBodyFontSize = document.body.style.fontSize;
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
    document.documentElement.style.fontSize = "13px";
    document.body.style.fontSize = "13px";
    return () => {
      document.documentElement.style.overflowX = previousHtmlOverflowX;
      document.body.style.overflowX = previousBodyOverflowX;
      document.documentElement.style.fontSize = previousHtmlFontSize;
      document.body.style.fontSize = previousBodyFontSize;
    };
  }, [isAdminRoute]);

  return null;
}
