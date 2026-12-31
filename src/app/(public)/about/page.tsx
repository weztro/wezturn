"use client";

import Link from "next/link";
import { ArrowRight, Compass, Eye, Sparkles } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";

export default function AboutPage() {
  const { settings, team } = useSite();

  return (
    <div className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Intro */}
        <AnimatedReveal>
          <div className="max-w-3xl space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
              About {settings.companyName}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {settings.about.headline}
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "var(--wz-muted)" }}>
              {settings.about.intro}
            </p>
          </div>
        </AnimatedReveal>

        {/* Vision, Mission, Journey */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <AnimatedReveal delay={0.05}>
            <div className="wz-surface p-7 h-full space-y-3">
              <Eye className="h-7 w-7 text-[var(--wz-accent)]" />
              <h2 className="text-xl font-bold">Our Vision</h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--wz-muted)" }}>
                {settings.about.vision}
              </p>
            </div>
          </AnimatedReveal>
          <AnimatedReveal delay={0.1}>
            <div className="wz-surface p-7 h-full space-y-3">
              <Compass className="h-7 w-7 text-[var(--wz-primary)]" />
              <h2 className="text-xl font-bold">Our Mission</h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--wz-muted)" }}>
                {settings.about.mission}
              </p>
            </div>
          </AnimatedReveal>
          <AnimatedReveal delay={0.15}>
            <div className="wz-surface p-7 h-full space-y-3">
              <Sparkles className="h-7 w-7 text-[var(--wz-secondary)]" />
              <h2 className="text-xl font-bold">Our Journey</h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--wz-muted)" }}>
                {settings.about.journey}
              </p>
            </div>
          </AnimatedReveal>
        </div>

        {/* Core Values */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold">Core Values</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {settings.about.values.map((val) => (
              <div key={val.id} className="wz-surface p-6 space-y-2">
                <h3 className="text-lg font-bold">{val.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--wz-muted)" }}>
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
                The Team
              </span>
              <h2 className="text-3xl font-bold mt-1">People Behind Wezturn</h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--wz-accent)] hover:underline"
            >
              <span>Work With Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div key={member.id} className="wz-surface p-6 space-y-4">
                <div className="flex items-center gap-4">
                  {member.avatar ? (
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="h-14 w-14 rounded-full object-cover border"
                      style={{ borderColor: "var(--wz-border)" }}
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full wz-gradient-bg text-white font-bold text-lg">
                      {member.name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-lg">{member.name}</h3>
                    <p className="text-xs text-[var(--wz-accent)]">{member.role}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--wz-muted)" }}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
