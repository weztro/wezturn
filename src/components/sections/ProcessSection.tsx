"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Code2, Cog, Rocket } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import type { SectionConfig } from "@/types/cms";

export function ProcessSection({ section }: { section?: SectionConfig }) {
  const { settings, animations } = useSite();
  const prefersReduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  };

  const scrollByAmount = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = 320;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  // Visual stage driven by horizontal scroll progress (0 -> 1)
  const stage: "code" | "compile" | "deploy" =
    scrollProgress >= 0.78
      ? "deploy"
      : scrollProgress >= 0.35
        ? "compile"
        : "code";

  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="space-y-3 mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-primary)]">
              {section?.subtitle || "How We Work"}
            </span>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {settings.process.headline}
              </h2>

              {/* Visual Code -> Compile -> Deploy Scroll-Linked Icon Animation + Arrows */}
              <div className="flex items-center gap-3 shrink-0">
                <div
                  aria-hidden="true"
                  className="flex items-center gap-2 rounded-full border px-3.5 py-1.5 shadow-sm"
                  style={{
                    borderColor: "var(--wz-border)",
                    backgroundColor: "var(--wz-surface)",
                  }}
                >
                  {/* Stage 1: Code */}
                  <motion.div
                    animate={{
                      scale: stage === "code" ? 1.15 : 0.92,
                      opacity: stage === "code" ? 1 : 0.45,
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    className="flex h-8 w-8 items-center justify-center rounded-full"
                    style={{
                      backgroundColor:
                        stage === "code"
                          ? "color-mix(in srgb, var(--wz-primary) 16%, transparent)"
                          : "transparent",
                      color: stage === "code" ? "var(--wz-primary)" : "var(--wz-muted)",
                    }}
                  >
                    <Code2 className="h-4 w-4" />
                  </motion.div>

                  {/* Animated connector 1 */}
                  <div
                    className="h-1 w-6 rounded-full overflow-hidden"
                    style={{ backgroundColor: "color-mix(in srgb, var(--wz-muted) 22%, transparent)" }}
                  >
                    <motion.div
                      className="h-full bg-[var(--wz-primary)]"
                      animate={{ width: `${Math.min(100, scrollProgress * 220)}%` }}
                      transition={{ duration: 0.15 }}
                    />
                  </div>

                  {/* Stage 2: Compile */}
                  <motion.div
                    animate={{
                      scale: stage === "compile" ? 1.15 : 0.92,
                      opacity: stage === "compile" ? 1 : 0.45,
                      rotate: stage === "compile" ? 180 : 0,
                    }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="flex h-8 w-8 items-center justify-center rounded-full"
                    style={{
                      backgroundColor:
                        stage === "compile"
                          ? "color-mix(in srgb, var(--wz-primary) 16%, transparent)"
                          : "transparent",
                      color: stage === "compile" ? "var(--wz-primary)" : "var(--wz-muted)",
                    }}
                  >
                    <Cog className="h-4 w-4" />
                  </motion.div>

                  {/* Animated connector 2 */}
                  <div
                    className="h-1 w-6 rounded-full overflow-hidden"
                    style={{ backgroundColor: "color-mix(in srgb, var(--wz-muted) 22%, transparent)" }}
                  >
                    <motion.div
                      className="h-full bg-emerald-500"
                      animate={{
                        width: `${Math.max(0, Math.min(100, (scrollProgress - 0.35) * 230))}%`,
                      }}
                      transition={{ duration: 0.15 }}
                    />
                  </div>

                  {/* Stage 3: Deploy (launches when reaching end) */}
                  <motion.div
                    animate={
                      stage === "deploy"
                        ? {
                            scale: [1, 1.25, 1.15],
                            y: [0, -5, -2],
                            opacity: 1,
                          }
                        : { scale: 0.92, y: 0, opacity: 0.45 }
                    }
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="flex h-8 w-8 items-center justify-center rounded-full"
                    style={{
                      backgroundColor:
                        stage === "deploy"
                          ? "rgba(16, 185, 129, 0.18)"
                          : "transparent",
                      color: stage === "deploy" ? "#10B981" : "var(--wz-muted)",
                    }}
                  >
                    <Rocket className="h-4 w-4" />
                  </motion.div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollByAmount("left")}
                    aria-label="Scroll process left"
                    className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[var(--wz-primary)]"
                    style={{
                      borderColor: "var(--wz-border)",
                      backgroundColor: "var(--wz-surface)",
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollByAmount("right")}
                    aria-label="Scroll process right"
                    className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[var(--wz-primary)]"
                    style={{
                      borderColor: "var(--wz-border)",
                      backgroundColor: "var(--wz-surface)",
                    }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <p className="max-w-2xl text-base sm:text-lg" style={{ color: "var(--wz-muted)" }}>
              {settings.process.subtitle}
            </p>
          </div>
        </AnimatedReveal>

        {/* Manual Horizontal Scrollable Process Steps */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        >
          {settings.process.steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={
                animations.enabled && !prefersReduced
                  ? { opacity: 0, y: 20 }
                  : false
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: "easeOut",
              }}
              className="wz-surface w-[270px] sm:w-[300px] shrink-0 snap-start p-6 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--wz-primary)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold font-mono text-[var(--wz-primary)]">
                  {step.number}
                </span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: "var(--wz-accent)" }}
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--wz-muted)" }}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
