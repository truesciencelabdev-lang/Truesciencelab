"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useCartStore } from "@/lib/cart/store";
import {
  LayoutDashboard,
  Package,
  MapPin,
  Settings,
  Heart,
  LogOut,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

export const ACCOUNT_NAV_ITEMS = [
  { href: "/account", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/account/orders", label: "Orders", icon: Package, exact: false },
  { href: "/account/addresses", label: "Addresses", icon: MapPin, exact: false },
  { href: "/account/settings", label: "Settings", icon: Settings, exact: false },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart, exact: false },
] as const;

export function isNavItemActive(
  pathname: string,
  href: string,
  exact: boolean
) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface AccountSidebarProps {
  userName: string;
  userEmail: string;
}

export function AccountSidebar({ userName, userEmail }: AccountSidebarProps) {
  const pathname = usePathname();
  const initial = (userName || "A").charAt(0).toUpperCase();

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 h-[calc(100vh-2rem)] sticky top-4 bg-trl-black text-white rounded-xl border border-white/10 p-5 m-4 shadow-xl justify-between font-sans">
      <div>
        {/* Brand Header */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group pt-1 pb-4"
          aria-label="True Science Lab — Home"
        >
          <div className="w-9 h-9 rounded-lg bg-black border border-white/20 flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/brand/tsl-logo-mark.png"
              alt="True Science Lab"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-extrabold tracking-[0.12em] text-white">
              TRUE SCIENCE LAB
            </span>
            <span className="text-[8.5px] font-semibold tracking-[0.2em] text-[#2EE6B8] uppercase mt-0.5">
              Research Portal
            </span>
          </div>
        </Link>

        {/* User Card */}
        <div className="bg-white/[0.06] border border-white/10 rounded-lg p-3.5 my-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[4px] bg-[#2EE6B8] text-trl-black font-bold flex items-center justify-center text-sm shrink-0">
              {initial}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate">{userName}</p>
              <p className="text-[11px] text-slate-300 truncate">{userEmail}</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1.5 mt-6">
          {ACCOUNT_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(pathname, item.href, item.exact);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-[4px] text-xs font-bold tracking-wide transition-all ${
                  active
                    ? "bg-white text-trl-black shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Navigation */}
      <div className="pt-4 border-t border-white/10 flex flex-col gap-1.5">
        <Link
          href="/shop"
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs text-white/60 hover:text-white hover:bg-white/[0.08] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Store</span>
        </Link>
        <button
          onClick={() => {
            useCartStore.getState().clear();
            void signOut({ callbackUrl: "/" });
          }}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors w-full text-left cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
