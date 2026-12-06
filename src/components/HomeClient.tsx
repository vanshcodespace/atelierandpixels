"use client";

import React, { useState } from "react";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { PortfolioSection } from "./PortfolioSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";
import { ProcessSection } from "./ProcessSection";
import { AboutSection } from "./AboutSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ContactSection } from "./ContactSection";

export function HomeClient() {
  const [selectedWebsiteType, setSelectedWebsiteType] = useState<string>("");

  return (
    <>
      <HeroSection />
      <ServicesSection onSelectService={setSelectedWebsiteType} />
      <PortfolioSection onSelectProjectType={setSelectedWebsiteType} />
      <WhyChooseUsSection />
      <ProcessSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection preselectedType={selectedWebsiteType} />
    </>
  );
}
