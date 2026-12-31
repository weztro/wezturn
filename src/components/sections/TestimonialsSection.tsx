"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { AnimatedReveal } from "@/components/animations/MotionPrimitives";
import type { SectionConfig, TestimonialItem } from "@/types/cms";

const PREVIEW_PLACEHOLDERS: TestimonialItem[] = [
  {
    id: "ph-1",
    clientName: "Verified Client Slot",
    designation: "Add real feedback in Admin",
    company: "Testimonials CMS",
    profileImage: "",
    feedback: "Publish your first verified client review in /admin/testimonials to display it here.",
    rating: 5,
    published: true,
    order: 0,
  },
  {
    id: "ph-2",
    clientName: "Client Story Slot",
    designation: "Placeholder Preview",
    company: "WEZTURN",
    profileImage: "",
    feedback: "Each published review automatically scrolls in this 2-column layout.",
    rating: 5,
    published: true,
    order: 1,
  },
  {
    id: "ph-3",
    clientName: "Partner Feedback Slot",
    designation: "Placeholder Preview",
    company: "WEZTURN",
    profileImage: "",
    feedback: "Supports client name, role, company, avatar, and 1–5 star ratings.",
    rating: 5,
    published: true,
    order: 2,
  },
  {
    id: "ph-4",
    clientName: "Customer Review Slot",
    designation: "Placeholder Preview",
    company: "WEZTURN",
    profileImage: "",
    feedback: "Manage, reorder, publish, or hide reviews anytime from the Admin Panel.",
    rating: 5,
    published: true,
    order: 3,
  },
];

function ReviewCard({ item }: { item: TestimonialItem }) {
  return (
    <div
      className="rounded-2xl border p-6 shadow-sm space-y-4 transition-colors"
      style={{
        borderColor: "var(--wz-border)",
        backgroundColor: "var(--wz-card-bg)",
      }}
    >
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < item.rating
                ? "fill-emerald-500 text-emerald-500"
                : "text-slate-300 fill-slate-200"
            }`}
          />
        ))}
      </div>

      <p className="text-sm sm:text-[15px] font-medium leading-relaxed">
        {item.feedback}
      </p>

      <div className="flex items-center gap-3 pt-1">
        {item.profileImage ? (
          <img
            src={item.profileImage}
            alt={item.clientName}
            className="h-10 w-10 rounded-full object-cover border"
            style={{ borderColor: "var(--wz-border)" }}
          />
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white font-bold text-sm">
            {item.clientName.slice(0, 1).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-sm font-bold truncate">{item.clientName}</p>
          <p className="text-xs truncate" style={{ color: "var(--wz-muted)" }}>
            {item.designation}
            {item.company ? ` · ${item.company}` : ""}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection({ section }: { section?: SectionConfig }) {
  const { testimonials, animations } = useSite();
  const prefersReduced = useReducedMotion();

  const hasReal = testimonials.length > 0;
  const sourceItems = hasReal ? testimonials : PREVIEW_PLACEHOLDERS;

  const avgRating = hasReal
    ? (
        testimonials.reduce((sum, t) => sum + (t.rating || 5), 0) /
        testimonials.length
      ).toFixed(1)
    : null;

  const stream = [...sourceItems, ...sourceItems];

  return (
    <section id="testimonials" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedReveal
          type={section?.animationType}
          duration={section?.animationDuration}
          delay={section?.animationDelay}
          scrollTrigger={section?.scrollTrigger}
        >
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {section?.title || "What Our Clients Say."}
            </h2>

            {/* Rating / Status Summary Strip */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-emerald-500 text-emerald-500"
                  />
                ))}
              </div>
              {hasReal ? (
                <span style={{ color: "var(--wz-muted)" }}>
                  <strong style={{ color: "var(--wz-text)" }}>
                    Average {avgRating} / 5
                  </strong>{" "}
                  · {testimonials.length} verified{" "}
                  {testimonials.length === 1 ? "review" : "reviews"}
                </span>
              ) : (
                <span style={{ color: "var(--wz-muted)" }}>
                  Placeholder layout · Add verified reviews in Admin
                </span>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
              >
                <span>Work with us</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </AnimatedReveal>

        {/* Horizontal Infinite Scrolling Reviews */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <motion.div
            className="flex w-max gap-6 py-2"
            animate={
              animations.enabled && !prefersReduced
                ? { x: ["0%", "-50%"] }
                : undefined
            }
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {stream.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="w-[310px] sm:w-[360px] shrink-0">
                <ReviewCard item={item} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
