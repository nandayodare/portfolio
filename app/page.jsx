import ScrollBackdrop from "../components/ScrollBackdrop";
import AmbientCanvas from "../components/AmbientCanvas";
import EditorialCursor from "../components/EditorialEffects";
import Navbar from "../components/Navbar";
import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import ToolsSection from "../components/sections/ToolsSection";
import BrandSection from "../components/sections/BrandSection";
import ProjectSection from "../components/sections/ProjectSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import OrganizationSection from "../components/sections/OrganizationSection";
import CertificateSection from "../components/sections/CertificateSection";
import ContactSection from "../components/sections/ContactSection";

// Server Component entry — keeps client JS isolated strictly to interactive islands.
export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <ScrollBackdrop />
      <AmbientCanvas />
      <EditorialCursor />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ToolsSection />
        <BrandSection />
        <ProjectSection />
        <ExperienceSection />
        <OrganizationSection />
        <CertificateSection />
        <ContactSection />
      </main>
    </div>
  );
}
