"use client";

import React from "react";

export function PixelHeart({
  color = "#ff4fd8",
  width = 14,
  height = 12,
  className = "",
}: {
  color?: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 7 6"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M1 0h2v1H1zM4 0h2v1H4zM0 1h7v2H0zM1 3h5v1H1zM2 4h3v1H2zM3 5h1v1H3z"
        fill={color}
      />
    </svg>
  );
}

export function PixelGift({
  boxColor = "#ffe14d",
  ribbonColor = "#d62b4b",
  size = 18,
  className = "",
}: {
  boxColor?: string;
  ribbonColor?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 2h8v2H0zM1 4h6v4H1z" fill={boxColor} />
      <path d="M3.5 2h1v6h-1z" fill={ribbonColor} />
      <path d="M2 0h2v2H2zM4 0h2v2H4z" fill={boxColor} />
    </svg>
  );
}

export function PocketWatchIcon({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 1.5h4M8 1.5v2" strokeLinecap="round" />
      <circle cx="8" cy="9.2" r="5.3" />
      <path d="M8 6.4v3l2 1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparxWindowPips() {
  return (
    <span className="flex items-center gap-[6px]" aria-hidden="true">
      <span className="flex size-[20px] items-center justify-center rounded-[3px] border-2 border-[#5a1a28]">
        <PixelHeart color="#a73346" width={10} height={9} />
      </span>
      <span className="size-[20px] rounded-[3px] border-2 border-[#5a1a28]" />
      <span className="size-[20px] rounded-[3px] border-2 border-[#5a1a28]" />
    </span>
  );
}

export function GridIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="5" height="7" rx="1" />
      <rect x="9.5" y="4" width="5" height="7" rx="1" />
      <rect x="16" y="4" width="5" height="7" rx="1" />
      <rect x="3" y="13" width="5" height="7" rx="1" />
      <rect x="9.5" y="13" width="5" height="7" rx="1" />
      <rect x="16" y="13" width="5" height="7" rx="1" />
    </svg>
  );
}
