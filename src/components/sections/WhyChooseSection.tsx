"use client";

import { motion } from "framer-motion";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import type { SectionConfig } from "@/types/cms";

export function WhyChooseSection({ section }: { section?: SectionConfig }) {
  const { settings, animations } = useSite();

  return (
    <section id="why-choose" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="max-w-2xl space-y-3 mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
              {section?.subtitle || "The Wezturn Advantage"}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              {settings.whyChoose.headline}
            </h2>
            <p className="text-base sm:text-lg" style={{ color: "var(--wz-muted)" }}>
              {settings.whyChoose.subtitle}
            </p>
          </div>
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {settings.whyChoose.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={animations.enabled ? { opacity: 0, y: 20 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: animations.duration,
                delay: idx * (animations.staggerInterval || 0.06),
              }}
              className={`group wz-surface p-6 space-y-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--wz-primary)] ${
                idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                style={{
                  borderColor: "var(--wz-border)",
                  backgroundColor: "color-mix(in srgb, var(--wz-primary) 10%, transparent)",
                }}
              >
                <DynamicIcon name={item.icon} className="h-5 w-5 text-[var(--wz-primary)]" />
              </div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--wz-muted)" }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
