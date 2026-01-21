"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, GraduationCap } from "lucide-react";

interface EducationStepProps {
  type: string;
  title: string;
  period: string;
  institution: string;
  location: string;
  specialization?: string;
  index: number;
}

export function EducationStep({
  type,
  title,
  period,
  institution,
  location,
  specialization,
  index,
}: EducationStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="mb-12 pb-12 border-b border-neutral-200 last:border-b-0 last:mb-0 last:pb-0"
    >
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left side - Icon and timeline */}
        <div className="flex items-start gap-4 md:w-32 flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div className="hidden md:block w-px h-full bg-gradient-to-b from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] min-h-[60px]"></div>
        </div>

        {/* Right side - Content */}
        <div className="flex-1">
          <div className="mb-2">
            <span className="text-sm font-bold text-[#0a2540] uppercase tracking-wide">
              {type}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-black mb-3">
            {title}
          </h3>
          
          <div className="space-y-2 text-neutral-600">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{period}</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span className="text-sm font-semibold">{institution}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">
                {location}
                {specialization && ` - ${specialization}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

