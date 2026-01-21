import { Navbar, Footer } from "@/layouts";
import { Process } from "@/features";
import { NoiseBackground, PageHero } from "@/components";

export default function ProcessPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <NoiseBackground />
      <Navbar />
      <PageHero 
        title="Mon Parcours" 
        description="Mon parcours professionnel et académique dans le domaine de la géomatique, du SIG et de la gestion de projets géospatiaux."
        showDownloadButton={true}
        cvUrl="/cv.pdf"
      />
      <Process />
      <Footer />
    </main>
  );
}

