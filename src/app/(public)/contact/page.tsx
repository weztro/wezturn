"use client";

import { Clock, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";

export default function ContactPage() {
  const { settings } = useSite();

  return (
    <div className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <AnimatedReveal>
          <div className="max-w-3xl space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wz-accent)]">
              Contact Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Let’s Build Something Extraordinary.
            </h1>
            <p className="text-lg" style={{ color: "var(--wz-muted)" }}>
              Share your idea, timeline, and requirements. Our team will get back to
              you with a tailored roadmap.
            </p>
          </div>
        </AnimatedReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="wz-surface p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold">Direct Contact</h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[var(--wz-accent)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase" style={{ color: "var(--wz-muted)" }}>
                      Email
                    </p>
                    <a href={`mailto:${settings.contact.email}`} className="font-medium hover:underline">
                      {settings.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[var(--wz-accent)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase" style={{ color: "var(--wz-muted)" }}>
                      Phone / WhatsApp
                    </p>
                    <a href={`tel:${settings.contact.phone}`} className="font-medium hover:underline">
                      {settings.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[var(--wz-accent)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase" style={{ color: "var(--wz-muted)" }}>
                      Location
                    </p>
                    <p className="font-medium">{settings.contact.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[var(--wz-accent)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase" style={{ color: "var(--wz-muted)" }}>
                      Business Hours
                    </p>
                    <p className="font-medium">{settings.contact.businessHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: "var(--wz-border)" }}>
                <p className="text-xs uppercase mb-3" style={{ color: "var(--wz-muted)" }}>
                  Social Channels
                </p>
                <div className="flex flex-wrap gap-2">
                  {settings.socialLinks
                    .filter((s) => s.visible)
                    .map((soc) => (
                      <a
                        key={soc.id}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-medium hover:border-[var(--wz-primary)]"
                        style={{ borderColor: "var(--wz-border)" }}
                      >
                        {soc.platform}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {settings.contact.formEnabled ? (
              <EnquiryForm />
            ) : (
              <div className="wz-surface p-8 text-center">
                <p style={{ color: "var(--wz-muted)" }}>
                  The enquiry form is currently paused. Please email us directly at{" "}
                  <a href={`mailto:${settings.contact.email}`} className="text-[var(--wz-accent)] underline">
                    {settings.contact.email}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
