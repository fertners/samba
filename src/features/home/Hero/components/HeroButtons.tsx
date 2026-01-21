"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { heroConfig } from "@/config";

export function HeroButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="flex flex-col sm:flex-row gap-4"
    >
      <a
        href="/cv.pdf"
        download
        className="border border-black px-8 py-3 text-sm uppercase tracking-widest hover:bg-black hover:text-white transition-colors flex items-center justify-center"
      >
        {heroConfig.buttons.primary.label}
        <ArrowRight className="ml-2 h-4 w-4" />
      </a>
      <Link
        href="/work"
        className="border border-neutral-200 px-8 py-3 text-sm uppercase tracking-widest text-neutral-600 hover:border-neutral-400 hover:text-black transition-colors text-center"
      >
        {heroConfig.buttons.secondary.label}
      </Link>
    </motion.div>
  );
}
