import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { WorkGrid } from "@/components/WorkGrid";
import { GrillMeCard } from "@/components/GrillMeCard";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative z-10 flex-1 w-full">
      <Hero />
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-16">
        <GrillMeCard />
      </section>
      <WorkGrid />
      <About />
      <Footer />
    </main>
  );
}
