"use client";

import { workConfig } from "@/config";
import Image from "next/image";

export function HeroProjects() {
  // Limiter à 3 projets seulement
  const displayedProjects = workConfig.projects.slice(0, 3);

  return (
    <div className="w-full overflow-hidden">
      <div className="flex gap-6 justify-center">
        {displayedProjects.map((project, index) => (
          <div
            key={`${project.title}-${index}`}
            className="flex-shrink-0 w-[250px] md:w-[300px] lg:w-[350px] group cursor-pointer"
          >
            <div className="relative h-[200px] md:h-[240px] lg:h-[280px] overflow-hidden border border-black/20 mb-3 group-hover:border-black/50 transition-all duration-300">
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                fill
                className="object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-white/40 group-hover:bg-white/20 transition-colors"></div>

              {/* Year badge */}
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 bg-black text-white text-xs font-medium">
                  {project.year}
                </span>
              </div>
            </div>

            {/* Project title */}
            <h3 className="text-base md:text-lg font-bold tracking-tighter text-black group-hover:translate-x-2 transition-transform duration-300">
              {project.title}
            </h3>
            <p className="text-black/70 group-hover:text-black/90 transition-colors text-xs">
              {project.subtitle}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

