import { Navbar, Footer } from "@/layouts";
import { Contact } from "@/features";
import { NoiseBackground } from "@/components";

export default function ContactPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <NoiseBackground />
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}

