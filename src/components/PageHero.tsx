"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import {
  Search,
  Code,
  FileCode,
  FlaskConical,
  TestTube,
  Brain,
  Telescope,
  Microscope,
  FileSearch,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Database,
  Terminal,
  GitBranch,
  Cpu,
  Network,
  Layers,
  Beaker,
  FileText,
  Wrench,
  Zap,
} from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  showDownloadButton?: boolean;
  cvUrl?: string;
}

export function PageHero({ title, subtitle, description, showDownloadButton, cvUrl }: PageHeroProps) {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-white pb-24">
      <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mt-16">
            <span className="bg-gradient-to-r from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] bg-clip-text text-transparent">
              {title}
            </span>
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-neutral-600 mt-4">
              {subtitle}
            </p>
          )}
          {description && (
            <p className="text-base md:text-lg text-neutral-500 mt-6 max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>
          )}
          {showDownloadButton && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8"
            >
              <a
                href={cvUrl || "/cv.pdf"}
                download
                className="inline-flex items-center gap-2 border-2 border-black px-6 py-3 text-sm uppercase tracking-widest hover:bg-black hover:text-white transition-colors font-medium"
              >
                <Download className="w-4 h-4" />
                Télécharger mon CV
              </a>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Icônes de recherche et développement en bas */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden z-10">
        <div className="flex items-center justify-between px-4 md:px-8 lg:px-12 xl:px-16 py-6">
          {[
            Search,
            Code,
            FileCode,
            FlaskConical,
            TestTube,
            Brain,
            Telescope,
            Microscope,
            FileSearch,
            BookOpen,
            GraduationCap,
            Lightbulb,
            Database,
            Terminal,
            GitBranch,
            Cpu,
            Network,
            Layers,
            Beaker,
            FileText,
            Wrench,
            Zap,
          ].map((Icon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Icon className="w-5 h-5 md:w-6 md:h-6" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

