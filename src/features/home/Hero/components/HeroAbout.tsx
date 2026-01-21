"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card } from "@/components/ui";

export function HeroAbout() {
  return (
    <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image dans une card à gauche */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card variant="bordered" className="p-0 overflow-hidden">
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="/imagehero.png"
                alt="À propos"
                fill
                className="object-cover"
              />
            </div>
          </Card>
        </motion.div>

        {/* Description à droite */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
            <span className="bg-gradient-to-r from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] bg-clip-text text-transparent">
              À propos
            </span>
          </h2>
          <p className="text-lg text-neutral-700 leading-relaxed">
            Passionné par la recherche et le développement, je suis alternant en R&D avec une forte
            appétence pour l'innovation technologique. Mon parcours m'a permis de développer des
            compétences solides en développement logiciel et en gestion de projets innovants.
          </p>
          <p className="text-lg text-neutral-700 leading-relaxed">
            Je m'efforce de créer des solutions technologiques qui répondent aux défis actuels tout
            en anticipant les besoins futurs. Mon approche combine rigueur technique et créativité
            pour transformer les idées en réalité.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

