"use client";

import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <Card variant="hover" className="group rounded-sm">
      <div className="mb-6 text-black/80 group-hover:text-black transition-colors">
        <div className="bg-black/10 p-3 inline-block rounded-sm group-hover:bg-black/20 transition-all duration-300">
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <h3 className="text-xl font-bold mb-4 text-black">{title}</h3>
      <p className="text-black/70 group-hover:text-black/90 transition-colors">
        {description}
      </p>
    </Card>
  );
}
