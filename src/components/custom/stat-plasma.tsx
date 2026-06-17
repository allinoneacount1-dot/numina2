import * as React from "react";
import { cn } from "@/lib/utils";

interface StatPlasmaProps {
  label: string;
  value: string | number;
  change?: number;
  format?: "number" | "percent" | "currency";
  className?: string;
}

export function StatPlasma({
  label,
  value,
  change,
  format = "number",
  className,
}: StatPlasmaProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === "string") return val;

    switch (format) {
      case "percent":
        return `${val.toFixed(1)}%`;
      case "currency":
        return val.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
      default:
        return val.toLocaleString();
    }
  };

  return (
    <div className={cn("flex flex-col", className)}>
      <p className="text-xs text-text-low uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-mono font-semibold text-plasma-400 glow-plasma">
        {formatValue(value)}
      </p>
      {change !== undefined && (
        <p
          className={cn(
            "text-xs font-medium mt-1",
            change >= 0 ? "text-success" : "text-danger"
          )}
        >
          {change >= 0 ? "+" : ""}
          {change.toFixed(2)}%
        </p>
      )}
    </div>
  );
}
