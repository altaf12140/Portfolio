import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { SkillsSection } from "./components/SkillsSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { AiAgentPlayground } from "./components/AiAgentPlayground";
import { GithubStatsSection } from "./components/GithubStatsSection";
import { EducationExperienceSection } from "./components/EducationExperienceSection";
import { ContactSection } from "./components/ContactSection";
import { ResumeModal } from "./components/ResumeModal";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 antialiased">
      {/* Sticky Navigation Bar */}
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Hero Section */}
      <HeroSection onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* About Me Section */}
      <AboutSection />

      {/* Skills Section with Animated Progress Bars */}
      <SkillsSection />

      {/* Services Provided Section */}
      <ServicesSection
        onSelectService={() => {
          const contactEl = document.getElementById("contact");
          if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Portfolio Projects Gallery */}
      <ProjectsSection />

      {/* Interactive AI Agent Assistant Playground */}
      <AiAgentPlayground />

      {/* GitHub Activity & Stats Integration */}
      <GithubStatsSection />

      {/* Education, Experience & Career Objective */}
      <EducationExperienceSection />

      {/* Contact Section with Form & Socials */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Resume Preview & Download Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      {/* Floating Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}
