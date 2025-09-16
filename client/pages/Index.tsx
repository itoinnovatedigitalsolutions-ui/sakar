import HeroCarousel from "@/components/site/HeroCarousel";
import AboutPreview from "@/components/site/AboutPreview";
import ProjectsSection from "@/components/site/ProjectsSection";
import SakarGroup from "@/components/site/SakarGroup";
import CareerSection from "@/components/site/CareerSection";

export default function Index() {
  return (
    <main>
      <HeroCarousel />
      <AboutPreview />
      <ProjectsSection />
      <SakarGroup />
      <CareerSection />
    </main>
  );
}
