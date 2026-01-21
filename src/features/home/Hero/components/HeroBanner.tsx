"use client";

import { motion } from "framer-motion";

export function HeroBanner() {
  return (
    <div className="w-full relative overflow-hidden bg-gradient-to-br from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] py-6">
      <div className="absolute inset-0 bg-black/10"></div>
      
      <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-white text-lg md:text-xl font-medium italic">
            "Jàngal ak jëf, jëf ak jàngal"
          </p>
          <p className="text-white/90 text-sm md:text-base mt-2">
            Apprendre et agir, agir et apprendre
          </p>
        </motion.div>
      </div>
    </div>
  );
}

