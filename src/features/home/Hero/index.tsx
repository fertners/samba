"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui";
import { heroConfig } from "@/config";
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
import {
  HeroHeadline,
  HeroButtons,
  HeroScrollIndicator,
  HeroProjects,
  HeroBanner,
} from "./components";

export function Hero() {

  return (
    <section className="relative flex items-center justify-center min-h-screen px-10 overflow-hidden rounded-b-[100px]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a2540]/10 via-[#1e3a5f]/10 to-transparent"></div>
      </div>
      <div className="w-full relative z-10">
        <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col items-center gap-10">
            <div className="text-center max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6 flex justify-center"
              >
                <Badge 
                  variant="outline" 
                  className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-800 border border-black text-white rounded-full px-4 py-2 uppercase tracking-wider"
                >
                  {heroConfig.badge}
                </Badge>
              </motion.div>

              <div className="flex justify-center">
                <HeroHeadline />
              </div>
            </div>
          </div>
        </div>

      {/* 
        <div className="w-full mt-8">
          <HeroProjects />
        </div> */}

        <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16">
          <div className="flex justify-center mt-8">
            <HeroButtons />
          </div>
        </div> 

        <HeroScrollIndicator />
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
