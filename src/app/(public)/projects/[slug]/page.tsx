"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { projects } = useSite();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-36 pb-24 text-center px-4">
        <div className="wz-surface max-w-md mx-auto p-10 space-y-4">
          <h1 className="text-2xl font-bold">Project Not Found</h1>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white wz-gradient-bg"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--wz-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          All Projects
        </Link>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full wz-gradient-bg px-3 py-1 font-semibold text-white">
              {project.category}
            </span>
            {project.projectType && (
              <span
                className="rounded-full border px-3 py-1"
                style={{ borderColor: "var(--wz-border)", color: "var(--wz-muted)" }}
              >
                {project.projectType}
              </span>
            )}
            {project.completionDate && (
              <span style={{ color: "var(--wz-muted)" }}>
                Completed: {project.completionDate}
              </span>
            )}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            {project.title}
          </h1>
          <p className="text-lg max-w-3xl" style={{ color: "var(--wz-muted)" }}>
            {project.description}
          </p>
        </div>

        {/* Cover Visual */}
        <div
          className="wz-surface overflow-hidden aspect-[16/10] flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--wz-primary) 12%, var(--wz-surface)), color-mix(in srgb, var(--wz-secondary) 10%, var(--wz-bg)))",
          }}
        >
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="text-center space-y-3 p-8">
              <Layers className="h-14 w-14 mx-auto text-[var(--wz-primary)] opacity-80" />
              <p className="text-sm font-mono uppercase tracking-widest opacity-75">
                {project.title}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-2xl font-bold">Overview</h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--wz-muted)" }}>
              {project.fullDescription || project.description}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="wz-surface p-6 space-y-3">
                <h3 className="font-bold">Key Highlights</h3>
                <ul className="space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[var(--wz-accent)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Project Gallery</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.gallery.map((img, i) => (
                    <img
                      key={`${img}-${i}`}
                      src={img}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="rounded-xl border w-full aspect-video object-cover"
                      style={{ borderColor: "var(--wz-border)" }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="wz-surface p-6 space-y-4">
              <h3 className="font-bold">Project Details</h3>
              {project.clientName && (
                <div>
                  <p className="text-xs uppercase" style={{ color: "var(--wz-muted)" }}>
                    Client
                  </p>
                  <p className="font-medium">{project.clientName}</p>
                </div>
              )}
              <div>
                <p className="text-xs uppercase mb-2" style={{ color: "var(--wz-muted)" }}>
                  Technologies
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2.5 py-1 text-xs"
                      style={{ borderColor: "var(--wz-border)" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white wz-gradient-bg"
                >
                  <span>Visit Live Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center rounded-full border py-3 text-sm font-semibold hover:border-[var(--wz-primary)]"
                style={{ borderColor: "var(--wz-border)" }}
              >
                Build Something Similar
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
