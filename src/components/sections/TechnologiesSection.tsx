"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import type { SectionConfig, TechCategory } from "@/types/cms";
import { cn } from "@/lib/utils";

const TECH_CATEGORIES: ("All" | TechCategory)[] = [
  "All",
  "Frontend",
  "Backend",
  "Mobile",
  "Database",
  "Cloud & Deployment",
  "Design",
];

export function TechnologiesSection({ section }: { section?: SectionConfig }) {
  const { technologies, animations } = useSite();
  const [selected, setSelected] = useState<"All" | TechCategory>("All");

  const filtered =
    selected === "All"
      ? technologies
      : technologies.filter((t) => t.category === selected);

  return (
    <section id="technologies" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-primary)]">
              {section?.subtitle || "Technology Ecosystem"}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              {section?.title || "Modern Stack. Proven Reliability."}
            </h2>
            <p className="text-base sm:text-lg" style={{ color: "var(--wz-muted)" }}>
              {section?.description}
            </p>
          </div>
        </AnimatedReveal>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {TECH_CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-all",
                  active
                    ? "text-white bg-[var(--wz-primary)] border-transparent shadow-sm"
                    : "hover:border-[var(--wz-primary)]"
                )}
                style={
                  !active
                    ? { borderColor: "var(--wz-border)", color: "var(--wz-muted)" }
                    : undefined
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {filtered.map((tech, idx) => (
            <motion.div
              key={tech.id}
              initial={animations.enabled ? { opacity: 0, scale: 0.94 } : false}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.025 }}
              className="wz-surface p-4 flex flex-col items-center justify-center text-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--wz-primary)]"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl border"
                style={{
                  borderColor: "var(--wz-border)",
                  backgroundColor: "color-mix(in srgb, var(--wz-primary) 10%, transparent)",
                }}
              >
                <DynamicIcon
                  name={tech.icon}
                  className="h-5 w-5 text-[var(--wz-primary)]"
                />
              </div>
              <div>
                <p className="text-sm font-semibold">{tech.name}</p>
                <p className="text-[10px]" style={{ color: "var(--wz-muted)" }}>
                  {tech.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
