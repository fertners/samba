import { Navbar, Footer } from "@/layouts";
import { Skills } from "@/features";
import { NoiseBackground, PageHero } from "@/components";

export default function SkillsPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <NoiseBackground />
      <Navbar />
      <PageHero 
        title="Compétences et loisirs" 
        description="Un aperçu de mes compétences techniques, des outils que j'utilise, ainsi que mes langues et centres d'intérêts."
      />
      <Skills />
      <Footer />
    </main>
  );
}

