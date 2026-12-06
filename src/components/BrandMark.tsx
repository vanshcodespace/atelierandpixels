import React from "react";

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export function BrandMark({ className = "", inverted = false }: BrandMarkProps) {
  const strokeColor = inverted ? "#F5EFE8" : "#720D20";
  const accentColor = inverted ? "#D8B5B5" : "#A64D5D";
  const textColor = inverted ? "text-ivory" : "text-charcoal";
  const subColor = inverted ? "text-soft-rose/80" : "text-charcoal-muted";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Editorial frame */}
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        {/* Stylised Atelier arch + pixel square */}
        <path
          d="M11 26L16.5 10.5L22 26"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 21.5H20"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <rect
          x="23.5"
          y="10.5"
          width="4"
          height="4"
          rx="0.75"
          fill={accentColor}
        />
        <rect
          x="23.5"
          y="17"
          width="3"
          height="3"
          rx="0.5"
          fill={strokeColor}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl sm:text-[22px] font-semibold tracking-tight ${textColor}`}
        >
          Atelier <span className="italic font-normal text-dusty-rose">&amp;</span> Pixels
        </span>
        <span
          className={`text-[9.5px] uppercase tracking-[0.22em] font-medium mt-1 ${subColor}`}
        >
          Digital Design Studio
        </span>
      </span>
    </span>
  );
}
