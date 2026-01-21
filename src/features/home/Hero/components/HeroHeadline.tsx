"use client";

import { motion } from "framer-motion";
import { TextGenerateEffect } from "@/components/TextGenerateEffect";
import { heroConfig } from "@/config";

export function HeroHeadline() {
  return (
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold m-0 leading-tight tracking-tighter">
      {heroConfig.headlines.map((headline, index) => (
        <span key={headline.text}>
          <TextGenerateEffect
            words={headline.text}
            className={`inline ${headline.className}`}
            duration={0.5}
            speed={0.2}
            initialDelay={0.2 + index * 0.2}
          />
          {index < heroConfig.headlines.length - 1 && " "}
        </span>
      ))}
    </h1>
  );
}
