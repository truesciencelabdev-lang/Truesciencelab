"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FlaskConical, HelpCircle, Home, LayoutGrid, ShoppingBag } from "lucide-react";
import { useCartItemCount, useCartStore } from "@/lib/cart/store";

const DOCK_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shop", label: "Shop", icon: LayoutGrid },
  { href: "/certificates", label: "COAs", icon: FlaskConical },
  { href: "/faq", label: "FAQ", icon: HelpCircle },
] as const;

export default function MobileBottomNav() {
  const pathname = usePathname();
  const openCart = useCartStore((state) => state.openCart);
  const itemCount = useCartItemCount();

  return (
    <div className="md:hidden fixed bottom-3 inset-x-0 z-40 px-3 pb-[env(safe-area-inset-bottom)] pointer-events-none">
      <nav
        aria-label="Mobile Bottom Navigation"
        className="pointer-events-auto max-w-md mx-auto rounded-full bg-[#0D1F30]/95 backdrop-blur-xl border border-white/15 shadow-[0_14px_34px_rgba(10,25,48,0.45)] p-1.5 grid grid-cols-5 items-center gap-1"
      >
        {DOCK_LINKS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname?.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-full transition-colors ${
                isActive
                  ? "bg-[#1A4B5A] text-white border border-trl-teal/25 shadow-inner"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] ${
                  isActive ? "text-trl-teal" : "text-current"
                }`}
                strokeWidth={isActive ? 2.1 : 1.75}
              />
              <span
                className={`text-[10.5px] leading-none tracking-tight ${
                  isActive ? "font-semibold text-white" : "font-medium"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={openCart}
          aria-label="Open bag"
          className="relative flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-full text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <span className="relative inline-flex">
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-trl-teal text-[#0D1F30] text-[9px] font-bold flex items-center justify-center leading-none">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </span>
          <span className="text-[10.5px] leading-none font-medium tracking-tight">Bag</span>
        </button>
      </nav>
    </div>
  );
}
