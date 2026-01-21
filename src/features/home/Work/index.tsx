"use client";

import { useState } from "react";
import { workConfig } from "@/config";
import { ProjectCard, ProjectModal } from "./components";

export function Work() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const handleProjectClick = (index: number) => {
    setSelectedProject(index);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section id="work" className="py-24 relative overflow-hidden">
        <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workConfig.projects.map((project, index) => (
              <div key={index} onClick={() => handleProjectClick(index)}>
                <ProjectCard
                  title={project.title}
                  subtitle={project.subtitle}
                  image={project.image}
                  year={project.year}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-40 right-0 w-32 h-32 border border-black/10"></div>
        <div className="absolute bottom-20 left-0 w-48 h-48 border border-black/5"></div>
      </section>

      {/* Modal */}
      {selectedProject !== null && (
        <ProjectModal
          project={workConfig.projects[selectedProject]}
          isOpen={selectedProject !== null}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}
