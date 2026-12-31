"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import type { SectionConfig } from "@/types/cms";

export function FaqSection({ section }: { section?: SectionConfig }) {
  const { faqs } = useSite();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
              {section?.subtitle || "Clarity Before You Start"}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              {section?.title || "Common Questions"}
            </h2>
            <p className="text-base sm:text-lg" style={{ color: "var(--wz-muted)" }}>
              {section?.description}
            </p>
          </div>
        </AnimatedReveal>

        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="wz-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left font-semibold text-base sm:text-lg transition-colors hover:text-[var(--wz-accent)]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[var(--wz-accent)]" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-6 pb-6 text-sm sm:text-base leading-relaxed border-t pt-4"
                        style={{
                          borderColor: "var(--wz-border)",
                          color: "var(--wz-muted)",
                        }}
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
