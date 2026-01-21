"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui";
import { ArrowRight, Mail } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#0a2540] via-[#1e3a5f] to-[#3b82f6]">
      <div className="absolute inset-0 bg-black/10"></div>
      
      <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">
              Prêt à collaborer ?
            </h2>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
              Discutons de vos projets de recherche et développement. 
              Je suis disponible pour des opportunités d'alternance et de collaboration.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button
                variant="secondary"
                className="bg-white text-[#0a2540] hover:bg-white/90 border-white group"
                size="lg"
              >
                <Mail className="mr-2 h-5 w-5" />
                Me contacter
                <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white/10 px-6 py-3 text-sm uppercase tracking-widest transition-colors group"
              >
                Télécharger mon CV
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

