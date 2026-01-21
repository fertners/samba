"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui";
import {
  Code,
  Database,
  Brain,
  Image as ImageIcon,
  FlaskConical,
  TestTube,
  Search,
  FileText,
  FileCode,
  GitBranch,
  BookOpen,
  Languages,
  Heart,
  Plane,
  Book,
  ChefHat,
  Users,
} from "lucide-react";
import { CircularProgress } from "./components/CircularProgress";

const skills = [
  { name: "Python", category: "Programmation", icon: Code, percentage: 90 },
  { name: "R", category: "Programmation", icon: Code, percentage: 75 },
  { name: "MATLAB", category: "Programmation", icon: Code, percentage: 85 },
  { name: "C++", category: "Programmation", icon: Code, percentage: 70 },
  { name: "Machine Learning", category: "IA & Data", icon: Brain, percentage: 88 },
  { name: "Deep Learning", category: "IA & Data", icon: Brain, percentage: 82 },
  { name: "Analyse de données", category: "IA & Data", icon: Database, percentage: 90 },
  { name: "Traitement d'images", category: "IA & Data", icon: ImageIcon, percentage: 80 },
  { name: "Prototypage", category: "Méthodologie", icon: FlaskConical, percentage: 85 },
  { name: "Tests & Validation", category: "Méthodologie", icon: TestTube, percentage: 78 },
  { name: "Veille technologique", category: "Méthodologie", icon: Search, percentage: 88 },
  { name: "Documentation scientifique", category: "Méthodologie", icon: FileText, percentage: 92 },
];

const software = [
  { name: "Jupyter Notebook", category: "Développement", icon: FileCode, percentage: 95 },
  { name: "PyCharm", category: "Développement", icon: FileCode, percentage: 88 },
  { name: "MATLAB", category: "Simulation", icon: Code, percentage: 85 },
  { name: "TensorFlow", category: "IA", icon: Brain, percentage: 80 },
  { name: "Git", category: "Versioning", icon: GitBranch, percentage: 90 },
  { name: "LaTeX", category: "Documentation", icon: BookOpen, percentage: 85 },
];

const languages = [
  { name: "Français", level: "Bilingue", percentage: 100, icon: Languages },
  { name: "Anglais", level: "Notions", percentage: 40, icon: Languages },
];

const interests = [
  { name: "Voyages", detail: "Allemagne", icon: Plane },
  { name: "Lecture", icon: Book },
  { name: "Cuisine", icon: ChefHat },
  { name: "Activités associatives", icon: Users },
];

export function Skills() {
  const [activeTab, setActiveTab] = useState<"skills" | "software" | "languages" | "interests">("skills");

  return (
    <section className="pb-24 pt-12 relative overflow-hidden bg-white">
      <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="flex justify-end">
          <div className="w-full">
            <div className="flex items-start justify-center ">

              
              {/* Switch */}
              <div className="flex items-center gap-3 my-12 flex-wrap justify-center">
                <button
                  onClick={() => setActiveTab("skills")}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    activeTab === "skills"
                      ? "text-black border-b-2 border-black"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  Compétences
                </button>
                <button
                  onClick={() => setActiveTab("software")}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    activeTab === "software"
                      ? "text-black border-b-2 border-black"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  Logiciels
                </button>
                <button
                  onClick={() => setActiveTab("languages")}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    activeTab === "languages"
                      ? "text-black border-b-2 border-black"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  Langues
                </button>
                <button
                  onClick={() => setActiveTab("interests")}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    activeTab === "interests"
                      ? "text-black border-b-2 border-black"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  Centres d'intérêts
                </button>
              </div>
            </div>

            <div>
              {/* Compétences */}
              {activeTab === "skills" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {skills.map((skill, index) => {
                      const Icon = skill.icon;
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                          className="border border-white/30 p-4 backdrop-blur-md bg-white/20 hover:bg-white/30 hover:border-white/50 transition-all duration-300 flex items-center gap-4 rounded-lg shadow-lg hover:shadow-xl"
                        >
                          <Icon className="w-6 h-6 text-[#0a2540] flex-shrink-0" />
                          <div className="flex-1">
                            <div className="text-sm text-neutral-600 mb-1">{skill.category}</div>
                            <div className="text-lg font-bold text-black">{skill.name}</div>
                          </div>
                          <CircularProgress percentage={skill.percentage} size={60} strokeWidth={6} />
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Logiciels */}
              {activeTab === "software" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {software.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                          className="border border-white/30 p-4 backdrop-blur-md bg-white/20 hover:bg-white/30 hover:border-white/50 transition-all duration-300 flex items-center gap-4 rounded-lg shadow-lg hover:shadow-xl"
                        >
                          <Icon className="w-6 h-6 text-[#0a2540] flex-shrink-0" />
                          <div className="flex-1">
                            <div className="text-sm text-neutral-600 mb-1">{item.category}</div>
                            <div className="text-lg font-bold text-black">{item.name}</div>
                          </div>
                          <CircularProgress percentage={item.percentage} size={60} strokeWidth={6} />
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Langues */}
              {activeTab === "languages" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                    {languages.map((language, index) => {
                      const Icon = language.icon;
                      return (
                        <motion.div
                          key={language.name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="border border-white/30 p-6 backdrop-blur-md bg-white/20 hover:bg-white/30 hover:border-white/50 transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl"
                        >
                          <div className="flex items-center gap-4 mb-4">
                            <Icon className="w-8 h-8 text-[#0a2540] flex-shrink-0" />
                            <div className="flex-1">
                              <div className="text-lg font-bold text-black">{language.name}</div>
                              <div className="text-sm text-neutral-600">{language.level}</div>
                            </div>
                          </div>
                          <div className="w-full bg-neutral-200 rounded-full h-3 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${language.percentage}%` }}
                              transition={{ duration: 1, delay: index * 0.2 }}
                              className="h-full bg-gradient-to-r from-[#0a2540] via-[#1e3a5f] to-[#3b82f6]"
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Centres d'intérêts */}
              {activeTab === "interests" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {interests.map((interest, index) => {
                      const Icon = interest.icon;
                      return (
                        <motion.div
                          key={interest.name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="border border-white/30 p-6 backdrop-blur-md bg-white/20 hover:bg-white/30 hover:border-white/50 transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl text-center"
                        >
                          <Icon className="w-12 h-12 text-[#0a2540] mx-auto mb-3" />
                          <div className="text-lg font-bold text-black mb-1">{interest.name}</div>
                          {interest.detail && (
                            <div className="text-sm text-neutral-600">{interest.detail}</div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

