import { Navbar, Footer } from "@/layouts";
import { Pricing } from "@/features";
import { NoiseBackground } from "@/components";

export default function PricingPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <NoiseBackground />
      <Navbar />
      <Pricing />
      <Footer />
    </main>
  );
}

