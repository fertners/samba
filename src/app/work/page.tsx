import { Navbar, Footer } from "@/layouts";
import { Work } from "@/features";
import { NoiseBackground, PageHero } from "@/components";

export default function WorkPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <NoiseBackground />
      <Navbar />
      <PageHero 
        title="Mes Projets" 
        description="Découvrez une sélection de mes réalisations en cartographie, SIG et développement géospatial. Chaque projet reflète mon expertise dans la manipulation et le traitement de données géospatiales."
      />
      <Work />
      <Footer />
    </main>
  );
}

