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
 * Universal True Science Lab Breadcrumb Navigation Component.
 * Minimalist uppercase editorial trail: HOME > SECTION > PAGE.
 */
export default function Breadcrumbs({
  items,
  className = "",
  theme = "light",
}: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  const isDark = theme === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      className={`font-sans ${className}`}
    >
      <ol
        role="list"
        className={`flex flex-wrap items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.12em] ${
          isDark ? "text-white/65" : "text-trl-muted"
        }`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={isDark ? "text-white/40" : "text-trl-black/30"}
                >
                  &gt;
                </span>
              )}

              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={`font-semibold truncate max-w-[240px] sm:max-w-none ${
                    isDark ? "text-white" : "text-trl-black"
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors truncate max-w-[180px] sm:max-w-none ${
                    isDark ? "hover:text-white" : "hover:text-trl-black"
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
