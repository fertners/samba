"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  className?: string;
  animate?: boolean;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  className,
  animate = true,
}: SectionHeaderProps) {
  const Wrapper = animate ? motion.div : "div";
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 },
      }
    : {};

  const isRightAligned = className?.includes("text-right");
  
  return (
    <Wrapper className={cn("mb-16 relative", className)} {...wrapperProps}>
      <div className={cn("flex items-center gap-4 mb-6", isRightAligned && "justify-end")}>
        {!isRightAligned && label && <div className="h-px w-12 bg-black/40"></div>}
        <div className="text-xs uppercase tracking-widest text-black/80">
          {label}
        </div>
        {isRightAligned && <div className="h-px w-12 bg-black/40"></div>}
      </div>
      <div className="relative">
        <h2 className={cn("text-4xl md:text-5xl font-bold tracking-tighter", isRightAligned && "text-right")}>
          <span className="bg-gradient-to-r from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] bg-clip-text text-transparent">
            {title}
          </span>
          {subtitle && (
            <>
              <br />
              <span className="bg-gradient-to-r from-[#1e3a5f] to-[#3b82f6] bg-clip-text text-transparent">
                {subtitle}
              </span>
            </>
          )}
        </h2>
        
        {/* SVG Macaroni en bas du titre */}
        <div className={cn("absolute  left-0", isRightAligned && "right-0 left-auto")}>
          <svg
            width="120"
            height="60"
            viewBox="0 0 120 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-black/10"
          >
            <path
              d="M0 30 Q30 15, 60 30 T120 30"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M10 35 Q40 20, 70 35 T130 35"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M20 25 Q50 10, 80 25 T140 25"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>
        </div>
      </div>
    </Wrapper>
  );
}
