"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCounterProps {
  value: number;
  label: string;
  prefix?: string;
  icon: LucideIcon;
}

function useCountUp(end: number, duration: number, start: number = 0) {
  const [count, setCount] = useState(start);
  const frameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [end, duration, start]);

  return count;
}

export function StatsCounter({ value, label, prefix = "+", icon: Icon }: StatsCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useCountUp(isInView ? value : 0, 2000, 0);

  return (
    <div ref={ref} className="text-center">
      <div className="flex items-center justify-start gap-2 mb-2">
        <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#0a2540]" />
        <div className="text-5xl md:text-6xl font-bold text-[#0a2540]">
          {prefix}
          {String(count).padStart(2, "0")}
        </div>
      </div>
      <div className="text-sm md:text-base text-neutral-600 font-medium text-left">
        {label}
      </div>
    </div>
  );
}

