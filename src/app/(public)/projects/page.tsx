"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import type { ProjectCategory } from "@/types/cms";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Websites",
  "Web Applications",
  "Mobile Applications",
  "E-commerce",
  "Custom Software",
];

export default function ProjectsPage() {
  const { projects } = useSite();
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    category === "All"
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <AnimatedReveal>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
              Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Selected Work & Case Studies.
            </h1>
            <p className="text-lg" style={{ color: "var(--wz-muted)" }}>
              Websites, web applications, mobile apps, e-commerce platforms, and
              custom software engineered by Wezturn.
            </p>
          </div>
        </AnimatedReveal>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-all",
                  active
                    ? "text-white wz-gradient-bg border-transparent"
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

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group wz-surface overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--wz-primary)]"
            >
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
                <span className="absolute top-3 left-3 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white border border-white/10">
                  {project.category}
                </span>
              </Link>

              <div className="p-6 flex flex-1 flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <Link href={`/projects/${project.slug}`}>
                    <h2 className="text-xl font-bold group-hover:text-[var(--wz-accent)] transition-colors">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="text-sm line-clamp-2" style={{ color: "var(--wz-muted)" }}>
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t text-xs" style={{ borderColor: "var(--wz-border)" }}>
                  <span style={{ color: "var(--wz-muted)" }}>
                    {project.completionDate}
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--wz-accent)]"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
