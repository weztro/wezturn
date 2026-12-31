"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { services } = useSite();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="pt-36 pb-24 text-center px-4">
        <div className="wz-surface max-w-md mx-auto p-10 space-y-4">
          <h1 className="text-2xl font-bold">Service Not Found</h1>
          <p className="text-sm" style={{ color: "var(--wz-muted)" }}>
            The requested service could not be found.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white wz-gradient-bg"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--wz-accent)]"
        >
          <ArrowLeft className="h-4 w-4" />
          All Services
        </Link>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{
                borderColor: "var(--wz-border)",
                backgroundColor: "color-mix(in srgb, var(--wz-primary) 15%, transparent)",
              }}
            >
              <DynamicIcon
                name={service.icon}
                className="h-7 w-7 text-[var(--wz-accent)]"
              />
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--wz-muted)" }}>
              {service.fullDescription || service.shortDescription}
            </p>

            <div className="wz-surface p-6 space-y-4">
              <h2 className="text-lg font-bold">What’s Included</h2>
              <ul className="space-y-2.5">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[var(--wz-accent)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Technologies We Use
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border px-3.5 py-1.5 text-xs font-medium"
                    style={{ borderColor: "var(--wz-border)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold mb-4">
              Start Your {service.title} Project
            </h2>
            <EnquiryForm defaultService={service.title} />
          </div>
        </div>
      </div>
    </div>
  );
}
