"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Loader2,
  Play,
  Smartphone,
  Terminal,
  TerminalSquare,
  Zap,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import type { SectionConfig } from "@/types/cms";

type CodeTabId = "web" | "mobile" | "custom";
type StudioTabId = CodeTabId | "output";

interface CodePreset {
  id: CodeTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  file: string;
  codeLines: string[];
  outputLogs: string[];
  outputBadge: string;
  outputSummary: string;
}

const CODE_PRESETS: CodePreset[] = [
  {
    id: "web",
    label: "Web Apps",
    icon: Globe,
    file: "app.config.ts",
    codeLines: [
      'import { createWebApp } from "@wezturn/core";',
      "",
      "export default createWebApp({",
      '  framework: "Next.js 16 + TypeScript",',
      '  styling: "Tailwind CSS + Motion",',
      '  backend: "Cloud Firestore · Auth",',
      "  ssr: true,",
      "});",
    ],
    outputBadge: "Web App Live · 200 OK",
    outputSummary: "Server-rendered App Router bundle ready with real-time Firestore sync.",
    outputLogs: [
      "✓ Compiled Next.js 16 App Router (TypeScript strict)",
      "✓ Connected Cloud Firestore & Auth rules",
      "✓ Optimized Core Web Vitals & SEO metadata",
      "🚀 Deployed to production edge",
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: Smartphone,
    file: "mobile.build.ts",
    codeLines: [
      'import { buildMobileApp } from "@wezturn/mobile";',
      "",
      "export default buildMobileApp({",
      '  targets: ["iOS", "Android"],',
      '  offlineSync: true,',
      '  pushNotifications: "FCM",',
      '  fpsTarget: 60,',
      "});",
    ],
    outputBadge: "iOS & Android Ready",
    outputSummary: "Unified cross-platform build with offline persistence and push alerts.",
    outputLogs: [
      "✓ Bundled iOS & Android native bridges",
      "✓ Enabled offline-first local cache & sync",
      "✓ Verified 60fps gestures & push notifications",
      "📱 Ready for App Store & Google Play",
    ],
  },
  {
    id: "custom",
    label: "Custom",
    icon: Terminal,
    file: "pipeline.ts",
    codeLines: [
      'import { createPipeline } from "@wezturn/cloud";',
      "",
      "export default createPipeline({",
      '  integrations: ["Stripe", "CRM", "Webhooks"],',
      '  roleAccess: "Admin + Staff RBAC",',
      '  auditLogs: true,',
      '  autoScale: "Cloud Run",',
      "});",
    ],
    outputBadge: "Pipeline Active",
    outputSummary: "Automated workflows, billing webhooks, and role-based access online.",
    outputLogs: [
      "✓ Verified webhook signatures & API schemas",
      "✓ Enforced role-based access control",
      "✓ Enabled automated CSV exports & audit logs",
      "⚡ Automation pipeline running",
    ],
  },
];

export function HeroSection({ section }: { section?: SectionConfig }) {
  const { settings, animations } = useSite();
  const prefersReduced = useReducedMotion();

  const [selectedCodeId, setSelectedCodeId] = useState<CodeTabId>("web");
  const [activeTab, setActiveTab] = useState<StudioTabId>("web");
  const [running, setRunning] = useState(false);

  const selectedPreset =
    CODE_PRESETS.find((p) => p.id === selectedCodeId) ?? CODE_PRESETS[0];

  const handleSelectCodeTab = (id: CodeTabId) => {
    setSelectedCodeId(id);
    setActiveTab(id);
  };

  const handleRunCode = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      setActiveTab("output");
    }, 350);
  };

  const words = settings.hero.headline.split(" ");
  const lastWord = words.pop() || "";
  const highlightWord = words.pop() || "";
  const leadingWords = words.join(" ");

  return (
    <section
      id="hero"
      className="relative overflow-hidden py-16 sm:py-24 text-white"
      style={{
        background:
          "linear-gradient(135deg, #071330 0%, #0B1D45 60%, #102A63 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Headline, Copy, CTAs, Trust Checks */}
          <motion.div
            initial={animations.enabled && !prefersReduced ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-blue-300">
              {section?.subtitle || settings.hero.badge}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.025em] leading-[1.1] text-white">
              {leadingWords}{" "}
              <span className="text-[#8AB4F8]">{highlightWord}</span>{" "}
              <span className="inline-block -rotate-2 rounded-lg bg-[#2563EB] px-3 py-0.5 font-mono text-[0.82em] font-bold text-white shadow-[4px_4px_0_rgba(147,197,253,0.45)]">
                {lastWord}
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
              {settings.hero.subheadline}
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href={settings.hero.primaryCtaHref || "/contact"}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all"
              >
                <Zap className="h-4 w-4" />
                <span>{settings.hero.primaryCtaLabel}</span>
              </Link>

              <Link
                href={settings.hero.secondaryCtaHref || "/projects"}
                className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-slate-100 px-6 py-3 text-sm font-semibold text-[#0F172A] shadow-sm transition-all"
              >
                <span>{settings.hero.secondaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust Checkmarks */}
            <motion.div
              initial={animations.enabled && !prefersReduced ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-300"
            >
              {[
                "Custom Architecture",
                "Responsive Design",
                "Dedicated Support",
              ].map((item, idx) => (
                <motion.span
                  key={item}
                  initial={animations.enabled && !prefersReduced ? { opacity: 0, x: -10 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 + idx * 0.08 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" />
                  <span>{item}</span>
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Engineering Studio Window with Run & Output Tab */}
          <motion.div
            initial={
              animations.enabled && !prefersReduced
                ? { opacity: 0, y: 22, scale: 0.97 }
                : false
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/15 bg-[#081229]/95 shadow-2xl backdrop-blur-xl overflow-hidden">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 bg-white/[0.03]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {activeTab === "output"
                    ? `output — ${selectedPreset.file}`
                    : selectedPreset.file}
                </span>
                <button
                  type="button"
                  onClick={handleRunCode}
                  disabled={running}
                  className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 px-2.5 py-1 text-[11px] font-bold text-[#071330] transition-colors disabled:opacity-70 cursor-pointer"
                >
                  {running ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Play className="h-3 w-3 fill-current" />
                  )}
                  <span>{running ? "Running" : "Run"}</span>
                </button>
              </div>

              {/* Interactive Tabs: Code Presets + Output */}
              <div className="flex flex-wrap items-center gap-1 border-b border-white/10 px-3 py-2 bg-white/[0.02]">
                {CODE_PRESETS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectCodeTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-[#2563EB] text-white shadow-sm"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setActiveTab("output")}
                  className={`ml-auto inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    activeTab === "output"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <TerminalSquare className="h-3.5 w-3.5" />
                  <span>Output</span>
                </button>
              </div>

              {/* Body: Code View or Visual Animated Output View */}
              <div className="p-5 min-h-[240px] font-mono text-xs sm:text-[13px] flex flex-col justify-center">
                {activeTab === "output" ? (
                  <motion.div
                    key={`out-${selectedPreset.id}`}
                    initial={animations.enabled && !prefersReduced ? { opacity: 0, scale: 0.96 } : false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 font-sans"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {selectedPreset.outputBadge}
                      </span>
                      <Link
                        href="/contact"
                        className="text-xs font-semibold text-[#60A5FA] hover:underline"
                      >
                        Build this →
                      </Link>
                    </div>

                    {/* Visual Animated Output per Code Preset */}
                    {selectedPreset.id === "web" && (
                      <div className="rounded-xl border border-white/10 bg-[#0B1836] p-3.5 space-y-3 overflow-hidden">
                        {/* Mini browser bar */}
                        <div className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5">
                          <Globe className="h-3.5 w-3.5 text-[#60A5FA]" />
                          <div className="h-2 w-28 rounded-full bg-white/20" />
                          <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.6, repeat: Infinity }}
                            className="ml-auto h-2 w-8 rounded-full bg-emerald-400/70"
                          />
                        </div>
                        {/* Mini animated webpage layout */}
                        <div className="grid grid-cols-3 gap-2.5">
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35 }}
                            className="col-span-2 rounded-lg bg-gradient-to-br from-[#2563EB]/40 to-[#60A5FA]/15 border border-[#60A5FA]/30 p-3 space-y-2"
                          >
                            <div className="h-2.5 w-20 rounded bg-white/80" />
                            <div className="h-2 w-full rounded bg-white/30" />
                            <div className="h-2 w-3/4 rounded bg-white/20" />
                            <motion.div
                              animate={{ scale: [1, 1.05, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="h-5 w-16 rounded-md bg-[#2563EB] mt-1"
                            />
                          </motion.div>
                          <div className="space-y-2">
                            {[0, 1, 2].map((bar) => (
                              <motion.div
                                key={bar}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.45, delay: bar * 0.12 }}
                                className="origin-left h-6 rounded-lg bg-white/10 border border-white/10 p-1.5 flex items-center"
                              >
                                <div className="h-2 w-full rounded bg-[#60A5FA]/60" />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedPreset.id === "mobile" && (
                      <div className="flex items-center justify-center py-1">
                        {/* Mini animated smartphone UI */}
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                          className="w-44 rounded-[22px] border-2 border-white/20 bg-[#0B1836] p-2.5 shadow-xl space-y-2"
                        >
                          <div className="mx-auto h-1.5 w-12 rounded-full bg-white/20" />
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.35 }}
                            className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#60A5FA] p-2.5 space-y-1.5"
                          >
                            <div className="h-2 w-16 rounded bg-white/90" />
                            <div className="h-1.5 w-24 rounded bg-white/60" />
                          </motion.div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {[0, 1].map((card) => (
                              <motion.div
                                key={card}
                                initial={{ opacity: 0, scale: 0.85 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.35, delay: 0.15 + card * 0.1 }}
                                className="h-11 rounded-lg bg-white/10 border border-white/10 p-2 space-y-1"
                              >
                                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                                <div className="h-1.5 w-10 rounded bg-white/40" />
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    )}

                    {selectedPreset.id === "custom" && (
                      <div className="rounded-xl border border-white/10 bg-[#0B1836] p-4 flex items-center justify-between gap-2">
                        {/* Node 1 */}
                        <motion.div
                          animate={{ scale: [1, 1.08, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/25 border border-[#60A5FA]/40 text-[#60A5FA]"
                        >
                          <Terminal className="h-5 w-5" />
                        </motion.div>

                        {/* Flowing Pulse 1 */}
                        <div className="relative h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            animate={{ x: ["-40%", "140%"] }}
                            transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                            className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent"
                          />
                        </div>

                        {/* Node 2 */}
                        <motion.div
                          animate={{ scale: [1, 1.08, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/25 border border-[#60A5FA]/40 text-white"
                        >
                          <Zap className="h-5 w-5" />
                        </motion.div>

                        {/* Flowing Pulse 2 */}
                        <div className="relative h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            animate={{ x: ["-40%", "140%"] }}
                            transition={{ duration: 1.4, repeat: Infinity, ease: "linear", delay: 0.45 }}
                            className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
                          />
                        </div>

                        {/* Node 3 */}
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-300"
                        >
                          <CheckCircle2 className="h-5 w-5" />
                        </motion.div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <div className="space-y-1.5 leading-relaxed">
                    {selectedPreset.codeLines.map((line, i) => (
                      <motion.div
                        key={`${selectedPreset.id}-${i}`}
                        initial={animations.enabled && !prefersReduced ? { opacity: 0, x: -6 } : false}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: i * 0.03 }}
                        className="flex gap-3"
                      >
                        <span className="select-none text-slate-600 w-4 text-right">
                          {i + 1}
                        </span>
                        <span
                          className={
                            line.startsWith("import")
                              ? "text-blue-300"
                              : line.startsWith("export")
                                ? "text-[#60A5FA]"
                                : "text-slate-200"
                          }
                        >
                          {line || " "}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
