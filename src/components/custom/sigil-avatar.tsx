"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SigilAvatarProps {
  seed: string;
  size?: "sm" | "md" | "lg" | "xl";
  status?: "awake" | "silence" | "failed";
  className?: string;
}

function generateSigilPath(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }

  const paths: string[] = [];
  const segments = 6 + (Math.abs(hash) % 4);

  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const innerR = 20 + ((hash >> (i * 3)) & 15);
    const outerR = 35 + ((hash >> (i * 3 + 4)) & 10);

    const x1 = 50 + Math.cos(angle) * innerR;
    const y1 = 50 + Math.sin(angle) * innerR;
    const x2 = 50 + Math.cos(angle + 0.3) * outerR;
    const y2 = 50 + Math.sin(angle + 0.3) * outerR;

    paths.push(`M ${x1} ${y1} L ${x2} ${y2}`);
  }

  const centerR = 8 + ((hash >> 8) & 7);
  paths.push(`M ${50 - centerR} 50 A ${centerR} ${centerR} 0 1 1 ${50 + centerR} 50 A ${centerR} ${centerR} 0 1 1 ${50 - centerR} 50`);

  return paths.join(" ");
}

const sizeClasses = {
  sm: "w-12 h-12",
  md: "w-20 h-20",
  lg: "w-32 h-32",
  xl: "w-48 h-48",
};

const statusColors = {
  awake: "text-aether-500",
  silence: "text-text-low",
  failed: "text-danger",
};

export function SigilAvatar({
  seed,
  size = "md",
  status = "awake",
  className,
}: SigilAvatarProps) {
  const path = React.useMemo(() => generateSigilPath(seed), [seed]);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-full",
        sizeClasses[size],
        status === "awake" && "animate-pulse-glow",
        className
      )}
    >
      <svg
        viewBox="0 0 100 100"
        className={cn(
          "w-full h-full",
          statusColors[status],
          status === "silence" && "opacity-40 grayscale"
        )}
      >
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.3"
        />
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle
          cx="50"
          cy="50"
          r="3"
          fill="currentColor"
          opacity="0.8"
        />
      </svg>
      {status === "awake" && (
        <div className="absolute inset-0 rounded-full border border-aether-500/20 animate-pulse" />
      )}
    </div>
  );
}
