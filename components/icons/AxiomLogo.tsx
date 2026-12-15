import React from "react";

interface AxiomLogoProps {
  className?: string;
  showText?: boolean;
  variant?: "dark" | "light";
}

export default function AxiomLogo({
  className = "",
  showText = true,
  variant = "dark",
}: AxiomLogoProps) {
  const isLight = variant === "light";
  const gradLeftId = isLight ? "axiomHexLeftLight" : "axiomHexLeftDark";
  const gradRightId = isLight ? "axiomHexRightLight" : "axiomHexRightDark";

  return (
    <div className={`inline-flex items-center gap-2.5 group shrink-0 ${className}`}>
      {/* Faithful Axiom One Hexagonal "A" + DNA Emblem (transparent background) */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradLeftId} x1="4" y1="6" x2="20" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? "#FFFFFF" : "#52525B"} />
            <stop offset="50%" stopColor={isLight ? "#D4D4D8" : "#18181B"} />
            <stop offset="100%" stopColor={isLight ? "#A1A1AA" : "#09090B"} />
          </linearGradient>
          <linearGradient id={gradRightId} x1="20" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? "#E4E4E7" : "#27272A"} />
            <stop offset="100%" stopColor={isLight ? "#A1A1AA" : "#09090B"} />
          </linearGradient>
        </defs>

        {/* Outer Beveled Hexagon Frame */}
        <path
          d="M20 2L35.6 11V29L20 38L4.4 29V11L20 2Z"
          stroke={`url(#${gradLeftId})`}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Subtle Inner Facet Highlight */}
        <path
          d="M20 4.6L33.3 12.3V27.7L20 35.4L6.7 27.7V12.3L20 4.6Z"
          stroke={isLight ? "#E4E4E7" : "#52525B"}
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Bold Inner "A" Chevron Rising to Top Apex */}
        {/* Left Leg */}
        <path
          d="M20 7.5L8.8 28.2L12.1 30.1L20 14.8Z"
          fill={`url(#${gradLeftId})`}
        />
        {/* Right Leg */}
        <path
          d="M20 7.5L31.2 28.2L27.9 30.1L20 14.8Z"
          fill={`url(#${gradRightId})`}
        />
        {/* Crisp Apex Ridge */}
        <path
          d="M8.8 28.2L20 7.5L31.2 28.2"
          stroke={isLight ? "#FFFFFF" : "#18181B"}
          strokeWidth="0.75"
          strokeLinejoin="round"
        />

        {/* DNA Double Helix Centered Inside the "A" Cavity */}
        <path
          d="M16.5 17.8C16.5 20.6 23.5 21.8 23.5 24.4C23.5 27 16.5 28.2 16.5 31.2"
          stroke={isLight ? "#FFFFFF" : "#09090B"}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M23.5 17.8C23.5 20.6 16.5 21.8 16.5 24.4C16.5 27 23.5 28.2 23.5 31.2"
          stroke={isLight ? "#A1A1AA" : "#52525B"}
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* DNA Base-Pair Rungs */}
        <line
          x1="17.2"
          y1="19.3"
          x2="22.8"
          y2="19.3"
          stroke={isLight ? "#E4E4E7" : "#18181B"}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="17.6"
          y1="24.4"
          x2="22.4"
          y2="24.4"
          stroke={isLight ? "#E4E4E7" : "#18181B"}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="17.2"
          y1="29.6"
          x2="22.8"
          y2="29.6"
          stroke={isLight ? "#E4E4E7" : "#18181B"}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-[17px] sm:text-[19px] font-extrabold tracking-[0.12em] ${
              isLight ? "text-white" : "text-[#09090B]"
            }`}
          >
            AXIOM ONE
          </span>
          <span
            className={`text-[9px] font-semibold tracking-[0.24em] uppercase mt-0.5 ${
              isLight ? "text-[#93C5FD]" : "text-[#52525B]"
            }`}
          >
            Research Peptides
          </span>
        </div>
      )}
    </div>
  );
}
