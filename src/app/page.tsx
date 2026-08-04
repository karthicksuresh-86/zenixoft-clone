"use client";

import React, { useState } from "react";
import ParticleLoader from "@/components/ui/ParticleLoader";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/hero/Hero";
import AboutSection from "@/components/about/AboutSection";
import ServicesSection from "@/components/services/ServicesSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import WhySection from "@/components/why/WhySection";
import TechStackSection from "@/components/techstack/TechStackSection";
import ProcessSection from "@/components/process/ProcessSection";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const [loaderComplete, setLoaderComplete] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#050505] overflow-x-hidden">
      {/* 1. Fullscreen Particle Loader */}
      {!loaderComplete && (
        <ParticleLoader onComplete={() => setLoaderComplete(true)} />
      )}

      {/* Main Website Structure */}
      <Navbar />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <WhySection />
      <TechStackSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
