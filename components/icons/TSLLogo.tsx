import React from "react";
import Image from "next/image";

interface TSLLogoProps {
  className?: string;
  showText?: boolean;
  variant?: "dark" | "light";
}

export default function TSLLogo({
  className = "",
  showText = true,
  variant = "dark",
}: TSLLogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "#FFFFFF" : "#0B0F0E";
  const subColor = isLight ? "#A7F3E3" : "#15241F";

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-2.5 group shrink-0 ${className}`}>
      <Image
        src="/assets/brand/tsl-logo-mark.png"
        alt={showText ? "" : "True Science Lab"}
        width={40}
        height={40}
        priority
        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover shrink-0 transition-transform duration-200 group-hover:scale-105"
      />

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className="text-[12px] min-[390px]:text-[13.5px] sm:text-[19px] font-extrabold tracking-[0.06em] sm:tracking-[0.12em] whitespace-nowrap"
            style={{ color: textColor }}
          >
            TRUE SCIENCE LAB
          </span>
          <span
            className="text-[7px] min-[390px]:text-[8px] sm:text-[9px] font-semibold tracking-[0.12em] sm:tracking-[0.24em] uppercase mt-0.5 whitespace-nowrap"
            style={{ color: subColor }}
          >
            Research-Grade Peptides
          </span>
        </div>
      )}
    </div>
  );
}
