"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import { DynamicIcon } from "@/components/ui/DynamicIcon";

export default function ServicesPage() {
  const { services } = useSite();

  return (
    <div className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <AnimatedReveal>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
              Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Full-Cycle Digital Engineering.
            </h1>
            <p className="text-lg" style={{ color: "var(--wz-muted)" }}>
              From strategy and UI/UX design to full-stack engineering, mobile apps, and
              automation—we build software tailored to your business goals.
            </p>
          </div>
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.id}
              className="wz-surface p-8 flex flex-col justify-between gap-6 transition-all hover:border-[var(--wz-primary)]"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl border"
                    style={{
                      borderColor: "var(--wz-border)",
                      backgroundColor:
                        "color-mix(in srgb, var(--wz-primary) 15%, transparent)",
                    }}
                  >
                    <DynamicIcon
                      name={service.icon}
                      className="h-6 w-6 text-[var(--wz-accent)]"
                    />
                  </div>
                  <h2 className="text-2xl font-bold">{service.title}</h2>
                </div>

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--wz-muted)" }}>
                  {service.fullDescription || service.shortDescription}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs sm:text-sm"
                      style={{ color: "var(--wz-muted)" }}
                    >
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[var(--wz-accent)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t"
                style={{ borderColor: "var(--wz-border)" }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2.5 py-1 text-xs"
                      style={{ borderColor: "var(--wz-border)", color: "var(--wz-muted)" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white wz-gradient-bg"
                >
                  <span>{service.ctaLabel || "Learn More"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
