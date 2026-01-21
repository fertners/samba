"use client";

import Image from "next/image";
import { Badge } from "@/components/ui";
import { Modal } from "@/components/ui/modal";

interface Project {
  title: string;
  subtitle: string;
  image: string;
  year: string;
  description?: string;
  technologies?: string[];
  link?: string;
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6 md:p-8">
        {/* Image */}
        <div className="relative w-full h-64 md:h-96 mb-6 rounded-lg overflow-hidden">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-2">
                {project.title}
              </h2>
              <p className="text-lg text-neutral-600 mb-2">{project.subtitle}</p>
            </div>
            <Badge variant="outline">{project.year}</Badge>
          </div>

          {project.description && (
            <div className="pt-4 border-t border-neutral-200">
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-neutral-700 leading-relaxed">{project.description}</p>
            </div>
          )}

          {project.technologies && project.technologies.length > 0 && (
            <div className="pt-4 border-t border-neutral-200">
              <h3 className="text-lg font-semibold mb-3">Technologies utilisées</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge key={index} variant="outline" className="text-sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {project.link && (
            <div className="pt-4 border-t border-neutral-200">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 underline"
              >
                Voir le projet
              </a>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

