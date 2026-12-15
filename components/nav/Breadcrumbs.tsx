import React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: LucideIcon | React.ComponentType<{ className?: string }>;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  theme?: "light" | "dark";
}

/**
 * Universal TRL Research Breadcrumb Navigation Component.
 * Minimalist uppercase editorial trail: HOME > SECTION > PAGE.
 */
export default function Breadcrumbs({
  items,
  className = "",
  theme = "dark",
}: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  const isDark = theme === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      className={`font-caviar ${className}`}
    >
      <ol
        role="list"
        className={`flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] ${
          isDark ? "text-white/65" : "text-slate-400"
        }`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={isDark ? "text-white/40" : "text-[#A1A1AA]"}
                >
                  &gt;
                </span>
              )}

              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={`font-semibold truncate max-w-[240px] sm:max-w-none ${
                    isDark ? "text-white" : "text-white"
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors truncate max-w-[180px] sm:max-w-none ${
                    isDark ? "hover:text-white" : "hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
