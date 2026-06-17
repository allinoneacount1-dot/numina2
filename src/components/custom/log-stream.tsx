"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface LogEntry {
  id: string;
  numenName: string;
  kind: "decision" | "trade" | "alert";
  message: string;
  timestamp: Date;
  txSig?: string;
}

interface LogStreamProps {
  entries: LogEntry[];
  className?: string;
}

const kindColors = {
  decision: "text-aether-500",
  trade: "text-plasma-400",
  alert: "text-warning",
};

const kindIcons = {
  decision: "◆",
  trade: "⟐",
  alert: "⚠",
};

export function LogStream({ entries, className }: LogStreamProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {entries.length === 0 ? (
        <p className="text-text-low text-sm text-center py-8">
          No activity yet. The Silence awaits.
        </p>
      ) : (
        entries.map((entry) => (
          <div
            key={entry.id}
            className="flex items-start gap-3 p-3 rounded-lg bg-void-800/50 border border-line/50"
          >
            <span className={cn("mt-0.5", kindColors[entry.kind])}>
              {kindIcons[entry.kind]}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-text-hi">
                  {entry.numenName}
                </span>
                <span className="text-xs text-text-low">
                  {entry.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <p className="text-sm text-text-mid mt-0.5 truncate">
                {entry.message}
              </p>
              {entry.txSig && (
                <a
                  href={`https://explorer.solana.com/tx/${entry.txSig}?cluster=devnet`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-aether-500 hover:underline mt-1 inline-block"
                >
                  View on Explorer ↗
                </a>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
