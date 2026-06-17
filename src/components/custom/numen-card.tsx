"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { SigilAvatar } from "./sigil-avatar";

interface NumenCardProps {
  name: string;
  seed: string;
  status: "awake" | "silence" | "failed";
  pnl: number;
  lastAction: string;
  onClick?: () => void;
  className?: string;
}

export function NumenCard({
  name,
  seed,
  status,
  pnl,
  lastAction,
  onClick,
  className,
}: NumenCardProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-300 hover:border-aether-500/50 hover:glow-aether",
        status === "awake" && "border-gradient-awake",
        className
      )}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <SigilAvatar seed={seed} size="md" status={status} />
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg text-text-hi truncate">
              {name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-xs font-medium",
                  status === "awake" && "text-success",
                  status === "silence" && "text-text-low",
                  status === "failed" && "text-danger"
                )}
              >
                <span
                  className={cn(
                    "w-2 h-2 rounded-full",
                    status === "awake" && "bg-success animate-pulse",
                    status === "silence" && "bg-text-low",
                    status === "failed" && "bg-danger"
                  )}
                />
                {status === "awake" ? "Awake" : status === "silence" ? "Silence" : "Failed"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-text-low uppercase tracking-wider">
              PnL
            </p>
            <p
              className={cn(
                "text-lg font-mono font-semibold",
                pnl >= 0 ? "text-success" : "text-danger"
              )}
            >
              {pnl >= 0 ? "+" : ""}
              {pnl.toFixed(2)}%
            </p>
          </div>
          <div>
            <p className="text-xs text-text-low uppercase tracking-wider">
              Last Action
            </p>
            <p className="text-sm text-text-mid truncate mt-1">
              {lastAction}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
