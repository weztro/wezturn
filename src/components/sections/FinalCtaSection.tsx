"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import type { SectionConfig } from "@/types/cms";

export function FinalCtaSection({ section }: { section?: SectionConfig }) {
  const { settings, animations } = useSite();
  const prefersReduced = useReducedMotion();

  return (
    <section id="final-cta" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="relative overflow-hidden rounded-3xl p-10 sm:p-16 text-center text-white wz-gradient-bg shadow-2xl">
            <motion.div
              aria-hidden="true"
              animate={
                animations.enabled && !prefersReduced
                  ? { x: ["-30%", "130%"] }
                  : undefined
              }
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_55%)] pointer-events-none"
            />
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                {settings.finalCta.headline}
              </h2>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                {settings.finalCta.description}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  href="/contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white text-[#080B16] px-8 py-4 text-sm sm:text-base font-bold shadow-lg transition-transform hover:scale-[1.03]"
                >
                  <span>{settings.finalCta.primaryButtonLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/40 bg-white/10 px-8 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  {settings.finalCta.secondaryButtonLabel}
                </Link>
              </div>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
