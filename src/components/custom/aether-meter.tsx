"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AetherMeterProps {
  balance: number;
  energy: number;
  maxEnergy?: number;
  className?: string;
}

export function AetherMeter({
  balance,
  energy,
  maxEnergy = 100,
  className,
}: AetherMeterProps) {
  const energyPercent = Math.min((energy / maxEnergy) * 100, 100);

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="flex flex-col items-end">
        <span className="text-xs text-text-low uppercase tracking-wider">
          $LMN Balance
        </span>
        <span className="text-lg font-mono font-semibold text-gold-500">
          {balance.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
      </div>
      <div className="w-px h-8 bg-line" />
      <div className="flex flex-col items-end">
        <span className="text-xs text-text-low uppercase tracking-wider">
          Energy
        </span>
        <div className="flex items-center gap-2">
          <div className="w-24 h-2 bg-void-800 rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                energyPercent > 60
                  ? "bg-aether-500"
                  : energyPercent > 30
                  ? "bg-warning"
                  : "bg-danger"
              )}
              style={{ width: `${energyPercent}%` }}
            />
          </div>
          <span className="text-sm font-mono text-text-mid">
            {energy}
          </span>
        </div>
      </div>
    </div>
  );
}
