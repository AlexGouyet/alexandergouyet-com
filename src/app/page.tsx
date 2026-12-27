import { Hero } from "@/components/Hero";
import { LatestWriting } from "@/components/LatestWriting";
import { About } from "@/components/About";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { GrillMeCard } from "@/components/GrillMeCard";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative z-10 flex-1 w-full">
      <Hero />
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-16">
        <GrillMeCard />
      </section>
      <ProjectsGrid />
      <LatestWriting />
      <About />
      <Footer />
    </main>
  );
}
