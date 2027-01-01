"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useSite } from "@/context/SiteContext";
import {
  AnimatedCounter,
  AnimatedReveal,
} from "@/components/animations/MotionPrimitives";
import type { SectionConfig } from "@/types/cms";

export function TrustSection({ section }: { section?: SectionConfig }) {
  const { settings, animations } = useSite();
  const prefersReduced = useReducedMotion();

  return (
    <section id="trust" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
                {section?.subtitle || "Who We Are"}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                {settings.trust.headline}
              </h2>
              <p
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: "var(--wz-muted)" }}
              >
                {settings.trust.description}
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
              {settings.trust.stats.map((stat, idx) => {
                const fallbackValues = ["5", "5", "20", "1"];
                const fallbackSuffixes = ["+", "+", "+", "+"];
                const isDash = !stat.value || stat.value.trim() === "—";
                const displayValue = isDash
                  ? fallbackValues[idx] ?? "5"
                  : stat.value;
                const displaySuffix = isDash
                  ? fallbackSuffixes[idx] ?? "+"
                  : stat.suffix;

                return (
                  <motion.div
                    key={stat.id}
                    initial={
                      animations.enabled && !prefersReduced
                        ? { opacity: 0, y: 20, scale: 0.96 }
                        : false
                    }
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={animations.enabled && !prefersReduced ? { y: -4 } : undefined}
                    className="wz-surface p-6 sm:p-8 transition-colors duration-300 hover:border-[var(--wz-primary)]"
                  >
                    <div className="text-3xl sm:text-4xl font-bold wz-gradient-text font-mono">
                      <AnimatedCounter value={displayValue} suffix={displaySuffix} />
                    </div>
                    <p
                      className="mt-2 text-sm font-medium"
                      style={{ color: "var(--wz-muted)" }}
                    >
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
