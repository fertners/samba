import { Navbar, Footer } from "@/layouts";
import {
  Hero,
  About,
  Skills,
  Process,
  CTA,
} from "@/features";
import { NoiseBackground } from "@/components";

export default function Home() {
  return (
    <main className="bg-white text-black min-h-screen">
      <NoiseBackground />
      <Navbar />
      <Hero />
      <About />
      {/* <Skills />
      <Process />
      <CTA /> */}
      
      <Footer />
    </main>
  );
}
