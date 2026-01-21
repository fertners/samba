"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeader } from "@/components/ui";
import { processConfig } from "@/config";
import { EducationStep, ExperienceStep } from "./components";

export function Process() {
  const [activeTab, setActiveTab] = useState<"formation" | "experiences">("formation");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="process"
      className="py-24 relative overflow-hidden bg-white"
    >
      <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Switch */}
          <div className="flex items-center justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveTab("formation")}
              className={`px-6 py-2 text-sm font-medium transition-all duration-300 ${
                activeTab === "formation"
                  ? "text-black border-b-2 border-black"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              Formation
            </button>
            <button
              onClick={() => setActiveTab("experiences")}
              className={`px-6 py-2 text-sm font-medium transition-all duration-300 ${
                activeTab === "experiences"
                  ? "text-black border-b-2 border-black"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              Expériences
            </button>
          </div>

          {/* Content */}
          <div className="space-y-0">
            {activeTab === "formation" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {processConfig.educations.map((education, index) => (
                  <EducationStep
                    key={index}
                    type={education.type}
                    title={education.title}
                    period={education.period}
                    institution={education.institution}
                    location={education.location}
                    specialization={education.specialization}
                    index={index}
                  />
                ))}
              </motion.div>
            )}

            {activeTab === "experiences" && (
              <div ref={ref} className="relative">
                {/* Vertical line */}
                <div className="absolute left-[39px] top-0 bottom-0 w-[2px] bg-black/30 md:left-1/2"></div>

                {processConfig.experiences.map((experience, index) => (
                  <ExperienceStep
                    key={index}
                    number={String(index + 1).padStart(2, '0')}
                    role={experience.role}
                    company={experience.company}
                    location={experience.location}
                    period={experience.period}
                    responsibilities={experience.responsibilities}
                    isEven={index % 2 !== 0}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
