"use client";

import React from "react";
import { useSite } from "@/context/SiteContext";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroTickerBar } from "@/components/sections/HeroTickerBar";
import { TrustSection } from "@/components/sections/TrustSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import type { SectionConfig } from "@/types/cms";

export default function HomePage() {
  const { sections } = useSite();

  const renderSection = (sec: SectionConfig) => {
    if (!sec.visible) return null;
    switch (sec.key) {
      case "hero":
        return (
          <React.Fragment key={sec.id}>
            <HeroSection section={sec} />
            <HeroTickerBar />
          </React.Fragment>
        );
      case "trust":
        return <TrustSection key={sec.id} section={sec} />;
      case "services":
        return <ServicesSection key={sec.id} section={sec} />;
      case "projects":
        return <ProjectsSection key={sec.id} section={sec} />;
      case "whyChoose":
        return <WhyChooseSection key={sec.id} section={sec} />;
      case "process":
        return <ProcessSection key={sec.id} section={sec} />;
      case "technologies":
        return <TechnologiesSection key={sec.id} section={sec} />;
      case "testimonials":
        return <TestimonialsSection key={sec.id} section={sec} />;
      case "faq":
        return <FaqSection key={sec.id} section={sec} />;
      case "finalCta":
        return <FinalCtaSection key={sec.id} section={sec} />;
      default:
        return null;
    }
  };

  return (
    <>
      {[...sections]
        .sort((a, b) => a.order - b.order)
        .map((sec) => renderSection(sec))}
    </>
  );
}
