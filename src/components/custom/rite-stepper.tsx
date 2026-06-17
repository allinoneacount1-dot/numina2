"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface Step {
  title: string;
  description: string;
}

interface RiteStepperProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export function RiteStepper({
  steps,
  currentStep,
  className,
}: RiteStepperProps) {
  return (
    <div className={cn("flex items-center justify-between", className)}>
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                index < currentStep &&
                  "bg-aether-500 text-white glow-aether",
                index === currentStep &&
                  "bg-gold-500 text-void-900 glow-gold",
                index > currentStep &&
                  "bg-surface-700 text-text-low border border-line"
              )}
            >
              {index < currentStep ? "✓" : index + 1}
            </div>
            <div className="mt-2 text-center">
              <p
                className={cn(
                  "text-xs font-medium",
                  index <= currentStep ? "text-text-hi" : "text-text-low"
                )}
              >
                {step.title}
              </p>
              <p className="text-xs text-text-low hidden sm:block">
                {step.description}
              </p>
            </div>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                "flex-1 h-px mx-2",
                index < currentStep ? "bg-aether-500" : "bg-line"
              )}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
