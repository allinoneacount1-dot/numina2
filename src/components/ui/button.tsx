"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aether-500 focus-visible:ring-offset-2 focus-visible:ring-offset-void-900 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-surface-700 text-text-hi hover:bg-surface-600 border border-line",
        gold:
          "bg-gold-500 text-void-900 hover:bg-gold-300 glow-gold font-semibold",
        aether:
          "bg-aether-500 text-white hover:bg-aether-300 glow-aether",
        ghost:
          "hover:bg-surface-700 hover:text-text-hi text-text-mid",
        link:
          "text-aether-500 underline-offset-4 hover:underline",
        outline:
          "border border-line bg-transparent hover:bg-surface-700 text-text-hi",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-md px-8 text-base",
        xl: "h-14 rounded-lg px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
