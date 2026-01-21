import { Navbar, Footer } from "@/layouts";
import { Features } from "@/features";
import { NoiseBackground } from "@/components";

export default function FeaturesPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <NoiseBackground />
      <Navbar />
      <Features />
      <Footer />
    </main>
  );
}

