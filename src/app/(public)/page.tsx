"use client";

import React from "react";
import { useSite } from "@/context/SiteContext";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroTickerBar } from "@/components/sections/HeroTickerBar";
import { TrustSection } from "@/components/sections/TrustSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { WhatMakesUsDifferentSection } from "@/components/sections/WhatMakesUsDifferentSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { PuzzleShowcaseSection } from "@/components/sections/PuzzleShowcaseSection";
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
        return null;
      case "whyChoose":
        return (
          <React.Fragment key={sec.id}>
            <WhyChooseSection section={sec} />
            <WhatMakesUsDifferentSection />
          </React.Fragment>
        );
      case "process":
        return <ProcessSection key={sec.id} section={sec} />;
      case "technologies":
        return null;
      case "testimonials":
        return <TestimonialsSection key={sec.id} section={sec} />;
      case "faq":
        return <FaqSection key={sec.id} section={sec} />;
      case "finalCta":
        return (
          <React.Fragment key={sec.id}>
            <PuzzleShowcaseSection />
            <FinalCtaSection section={sec} />
          </React.Fragment>
        );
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
