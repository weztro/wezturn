"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sliders,
  Sparkles,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";

const CONTROL_ITEMS = [
  "Edit Website Text & Headings",
  "Update Services & Contact Info",
  "Add Projects, Reviews & FAQs",
  "Upload Photos & Logo Easily",
  "Manage Multiple Pages",
  "View Customer Enquiries",
  "See Who Visits Your Site",
  "Team & Staff Access Control",
  "Custom Business Tools",
  "Automated Customer Alerts",
];

export function WhatMakesUsDifferentSection() {
  const { animations } = useSite();
  const prefersReduced = useReducedMotion();
  const canAnimate = animations.enabled && !prefersReduced;

  return (
    <section id="what-makes-us-different" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <motion.div
            initial={canAnimate ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.div
              animate={canAnimate ? { opacity: [1, 0.35, 1] } : undefined}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--wz-primary)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>What Makes Us Different</span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]">
              Full Site Configuration.{" "}
              <span className="text-[var(--wz-primary)]">Your Own Admin Panel.</span>
            </h2>

            <p
              className="text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--wz-muted)" }}
            >
              Most agencies hand over a static website and charge for every
              change. At WEZTURN, we build a simple admin panel so you can
              manage your entire website anytime — no coding needed.
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  icon: Sliders,
                  title: "Update Everything Yourself",
                  desc: "Change headlines, photos, projects, services, reviews, and contact details in seconds from one easy screen.",
                },
                {
                  icon: Sparkles,
                  title: "Built Around Your Needs",
                  desc: "Every control in your admin panel is designed specifically for how your business works.",
                },
                {
                  icon: Layers,
                  title: "Instant Updates & Full Ownership",
                  desc: "Publish changes live with one click, track customer enquiries, and see how many visitors browse your site.",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={canAnimate ? { opacity: 0, x: -12 } : false}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex items-start gap-3.5"
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: "var(--wz-border)",
                        backgroundColor: "color-mix(in srgb, var(--wz-primary) 10%, transparent)",
                      }}
                    >
                      <Icon className="h-5 w-5 text-[var(--wz-primary)]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base">{item.title}</h3>
                      <p
                        className="text-xs sm:text-sm leading-relaxed"
                        style={{ color: "var(--wz-muted)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--wz-primary)] hover:bg-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5"
              >
                <span>Get Your Custom Admin Panel</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Clean Scrollable List */}
          <motion.div
            initial={canAnimate ? { opacity: 0, y: 20, scale: 0.97 } : false}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="wz-surface p-6 sm:p-7 space-y-5">
              <div className="border-b border-slate-200 pb-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#2563EB] font-bold">
                  Easy To Use
                </p>
                <h3 className="text-lg font-bold text-slate-900">
                  Your Website Control Panel
                </h3>
              </div>

              {/* Scrollable Clean List */}
              <div className="max-h-[290px] overflow-y-auto pr-1 space-y-2.5">
                {CONTROL_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={canAnimate ? { opacity: 0, x: -8 } : false}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.22, delay: idx * 0.03 }}
                    className="flex items-center gap-3 rounded-xl border border-blue-200/80 bg-blue-50/50 px-4 py-3"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span className="text-sm font-medium text-slate-900">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center pt-2 border-t border-slate-100 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Changes go live instantly — no coding needed
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
