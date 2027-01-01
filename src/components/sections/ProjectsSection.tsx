"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import type { ProjectCategory, SectionConfig } from "@/types/cms";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Websites",
  "Web Applications",
  "Mobile Applications",
  "E-commerce",
  "Custom Software",
];

export function ProjectsSection({ section }: { section?: SectionConfig }) {
  const { projects } = useSite();
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
                {section?.subtitle || "Portfolio"}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {section?.title || "Selected Work. Real Impact."}
              </h2>
              <p className="text-base sm:text-lg" style={{ color: "var(--wz-muted)" }}>
                {section?.description}
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--wz-accent)] hover:underline shrink-0"
            >
              <span>Explore Full Portfolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </AnimatedReveal>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-all",
                  active
                    ? "text-white wz-gradient-bg border-transparent shadow-md"
                    : "hover:border-[var(--wz-primary)]"
                )}
                style={!active ? { borderColor: "var(--wz-border)", color: "var(--wz-muted)" } : undefined}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group wz-surface overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--wz-primary)]"
              >
                {/* Cover Image / Stylized Visual */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden block"
                  style={{
                    background:
                      "linear-gradient(135deg, color-mix(in srgb, var(--wz-primary) 28%, var(--wz-surface)), color-mix(in srgb, var(--wz-secondary) 26%, var(--wz-bg)))",
                  }}
                >
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Layers className="h-10 w-10 text-[var(--wz-accent)] mb-3 opacity-80" />
                      <span className="text-xs font-mono uppercase tracking-widest opacity-70">
                        {project.projectType || project.category}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white border border-white/10">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="rounded-full wz-gradient-bg px-2.5 py-1 text-[10px] font-semibold text-white">
                        Featured
                      </span>
                    )}
                  </div>
                </Link>

                {/* Content */}
                <div className="p-6 flex flex-1 flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="text-xl font-bold tracking-tight group-hover:text-[var(--wz-accent)] transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <p
                      className="text-sm leading-relaxed line-clamp-2"
                      style={{ color: "var(--wz-muted)" }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border px-2 py-0.5 text-[11px]"
                          style={{
                            borderColor: "var(--wz-border)",
                            color: "var(--wz-muted)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center justify-between pt-3 border-t text-xs"
                      style={{ borderColor: "var(--wz-border)" }}
                    >
                      <span style={{ color: "var(--wz-muted)" }}>
                        {project.completionDate}
                      </span>
                      <div className="flex items-center gap-3">
                        {project.projectUrl && (
                          <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold hover:underline"
                            style={{ color: "var(--wz-text)" }}
                          >
                            <span>Live Site</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-[var(--wz-primary)]"
                        >
                          <span>Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="wz-surface p-12 text-center">
            <p style={{ color: "var(--wz-muted)" }}>
              No projects published in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
