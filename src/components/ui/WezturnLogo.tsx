"use client";

import React from "react";

export function WezturnLogo({
  darkSurface = false,
  compact = false,
  className = "",
}: {
  darkSurface?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const id = React.useId().replace(/:/g, "");

  return (
    <span className={`inline-flex items-center gap-0.5 select-none ${className}`}>
      {/* Ribbon W Mark */}
      <svg
        viewBox="2 2 59 40"
        className={compact ? "h-7 w-auto" : "h-8 w-auto"}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`wz-l1-${id}`} x1="6" y1="6" x2="22" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0842E6" />
            <stop offset="100%" stopColor="#00289E" />
          </linearGradient>
          <linearGradient id={`wz-l2-${id}`} x1="16" y1="38" x2="34" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="100%" stopColor="#00B8FF" />
          </linearGradient>
          <linearGradient id={`wz-l3-${id}`} x1="30" y1="6" x2="44" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0044CC" />
            <stop offset="100%" stopColor="#006BFF" />
          </linearGradient>
          <linearGradient id={`wz-l4-${id}`} x1="38" y1="38" x2="58" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#008CFF" />
            <stop offset="100%" stopColor="#0CE0FF" />
          </linearGradient>
        </defs>

        <path
          d="M9 9L19.5 34.5"
          stroke={`url(#wz-l1-${id})`}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M19.5 34.5L32 10.5"
          stroke={`url(#wz-l2-${id})`}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M32 10.5L43.5 34.5"
          stroke={`url(#wz-l3-${id})`}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M43.5 34.5L55 9"
          stroke={`url(#wz-l4-${id})`}
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>

      {/* Wordmark */}
      {!compact && (
        <span
          className="-ml-0.5 text-[24px] font-extrabold tracking-[-0.03em] leading-none lowercase"
          style={{ color: darkSurface ? "#FFFFFF" : "#071A40" }}
        >
          ezturn
        </span>
      )}
    </span>
  );
}
