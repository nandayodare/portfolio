import ScrollBackdrop from "../components/ScrollBackdrop";
import AmbientCanvas from "../components/AmbientCanvas";
import BotanicalAtmosphere from "../components/BotanicalAtmosphere";
import Navbar from "../components/Navbar";
import HeroSection from "../components/sections/HeroSection";
import RecruiterSnapshotSection from "../components/sections/RecruiterSnapshotSection";
import ProjectSection from "../components/sections/ProjectSection";
import AboutSection from "../components/sections/AboutSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import ToolsSection from "../components/sections/ToolsSection";
import CertificateSection from "../components/sections/CertificateSection";
import ContactSection from "../components/sections/ContactSection";

// Server Component root page — isolates client JS strictly to interactive islands.
export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <ScrollBackdrop />
      <AmbientCanvas />
      <BotanicalAtmosphere />
      <Navbar />

      <main className="relative">
        <HeroSection />
        <RecruiterSnapshotSection />
        <ProjectSection />
        <AboutSection />
        <ExperienceSection />
        <ToolsSection />
        <CertificateSection />
        <ContactSection />
      </main>
    </div>
  );
}
