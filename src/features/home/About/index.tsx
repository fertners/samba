"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, Briefcase, ArrowRight } from "lucide-react";
import { Button, SectionHeader } from "@/components/ui";
import { StatsCounter } from "./components/StatsCounter";

export function About() {
  return (
    <section className="pt-24 pb-36 relative overflow-hidden bg-white">
      <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Description à gauche */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <SectionHeader title="Qui suis-je ?" animate={false} />
            <p className="text-lg text-neutral-700 leading-relaxed">
              Je suis Samba DIHEDOU apprenti chef de projet SIG au département de la Haute-Marne.
            </p>
            <p className="text-lg text-neutral-700 leading-relaxed">
              J'ai une passion pour la manipulation, la gestion et le traitement de données géospatiales. Pour moi, le SIG est la clé de la solution des problèmes d'aujourd'hui. Sérieux et autonome, j'aime travailler en équipe dans un environnement d'échange.
            </p>

            {/* Statistiques */}
            <div className="grid grid-cols-2 gap-6 pt-6 justify-start">
              <StatsCounter value={3} label="Années d'expériences" icon={Calendar} />
              <StatsCounter value={49} label="Projets achevés" icon={Briefcase} />
            </div>

            {/* Bouton */}
            <div className="pt-6 flex gap-4">
              <Button
                variant="outline"
                className="group"
              >
                Mon parcours
                <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="secondary"
                className="group"
              >
                Mes compétences
                <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
          </motion.div>

          {/* Image à droite */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full flex items-center justify-center"
          >
            {/* Cercle avec dégradé bleu derrière l'image */}
            <div className="absolute inset-0 flex items-center justify-center z-0">
              <div className="w-[90%] h-[90%] rounded-full bg-gradient-to-br from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] opacity-15 blur-3xl"></div>
            </div>
            
            {/* Image */}
            <div className="relative z-10 w-full flex items-center justify-center">
              <div className="relative w-[500px] h-[500px] md:w-[600px] md:h-[600px] lg:w-[700px] lg:h-[700px] rounded-full overflow-hidden">
                <Image
                  src="/imagehero.png"
                  alt="À propos"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

