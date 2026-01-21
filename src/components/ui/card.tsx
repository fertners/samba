"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "hover" | "bordered";
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    const variants = {
      default: "border-2 border-black/20 bg-black/5 backdrop-blur-sm p-8",
      hover:
        "border-2 border-black/20 bg-black/5 backdrop-blur-sm p-8 hover:border-black/50 hover:bg-black/10 transition-all duration-300",
      bordered: "border-2 border-black/20 p-8",
    };

    return (
      <div ref={ref} className={cn(variants[variant], className)} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export { Card };
