"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import type { SectionConfig } from "@/types/cms";

export function ServicesSection({ section }: { section?: SectionConfig }) {
  const { services, animations } = useSite();

  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
                {section?.subtitle || "What We Do"}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {section?.title || "Capabilities Engineered for Growth."}
              </h2>
              <p className="text-base sm:text-lg" style={{ color: "var(--wz-muted)" }}>
                {section?.description}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--wz-accent)] hover:underline shrink-0"
            >
              <span>View All Services</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </AnimatedReveal>

        <div className="flex flex-wrap justify-center gap-6">
          {services.map((service, idx) => {
            const isFeatured = idx === 1;
            return (
              <motion.div
                key={service.id}
                initial={animations.enabled ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: animations.duration,
                  delay: idx * (animations.staggerInterval || 0.06),
                }}
                className={`group relative w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] p-6 flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  isFeatured
                    ? "bg-[#08142C] text-white border-[#1E3A8A] shadow-xl"
                    : "wz-surface hover:border-[var(--wz-primary)]"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient || "from-blue-500/10 to-purple-500/5"} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10 space-y-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl border transition-colors group-hover:border-[var(--wz-accent)]"
                    style={{
                      borderColor: isFeatured ? "rgba(255,255,255,0.18)" : "var(--wz-border)",
                      backgroundColor: isFeatured
                        ? "rgba(37, 99, 235, 0.25)"
                        : "color-mix(in srgb, var(--wz-primary) 12%, transparent)",
                    }}
                  >
                    <DynamicIcon
                      name={service.icon}
                      className={`h-6 w-6 ${isFeatured ? "text-[#60A5FA]" : "text-[var(--wz-primary)]"}`}
                    />
                  </div>

                  <h3 className="text-xl font-bold tracking-tight">{service.title}</h3>
                  <p
                    className={`text-sm leading-relaxed ${isFeatured ? "text-slate-300" : ""}`}
                    style={!isFeatured ? { color: "var(--wz-muted)" } : undefined}
                  >
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-1.5 pt-2">
                    {service.features.slice(0, 3).map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2 text-xs ${isFeatured ? "text-slate-200" : ""}`}
                        style={!isFeatured ? { color: "var(--wz-muted)" } : undefined}
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${isFeatured ? "text-[#60A5FA]" : "text-[var(--wz-primary)]"}`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="relative z-10 mt-6 pt-4 border-t flex items-center justify-between"
                  style={{ borderColor: isFeatured ? "rgba(255,255,255,0.14)" : "var(--wz-border)" }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-md px-2 py-0.5 text-[10px] font-medium border ${
                          isFeatured ? "text-slate-200 border-white/20" : ""
                        }`}
                        style={
                          !isFeatured
                            ? { borderColor: "var(--wz-border)", color: "var(--wz-muted)" }
                            : undefined
                        }
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className={`inline-flex items-center gap-1 text-xs font-semibold group-hover:translate-x-0.5 transition-transform ${
                      isFeatured ? "text-[#60A5FA]" : "text-[var(--wz-primary)]"
                    }`}
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
