"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Play, RotateCcw, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useSite } from "@/context/SiteContext";
import {
  getAnimationConfig,
  logAdminActivity,
  saveAnimationConfig,
} from "@/lib/firestore/cmsService";
import { DEFAULT_ANIMATION_CONFIG } from "@/constants/defaultData";
import type { AnimationConfig, AnimationType } from "@/types/cms";

const ANIM_TYPES: AnimationType[] = [
  "fade",
  "slide",
  "scale",
  "rotate",
  "stagger",
  "blur",
  "textReveal",
  "parallax",
];

export default function AdminAnimationsPage() {
  const { user } = useAdminAuth();
  const { refreshSiteData } = useSite();
  const [config, setConfig] = useState<AnimationConfig>(DEFAULT_ANIMATION_CONFIG);
  const [previewKey, setPreviewKey] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getAnimationConfig("draft").then(setConfig);
  }, []);

  const handleSave = async (publishNow = false) => {
    setSaving(true);
    try {
      await saveAnimationConfig(config, "draft");
      if (publishNow) {
        await saveAnimationConfig(config, "published");
        await refreshSiteData("published");
      }
      await logAdminActivity(
        publishNow ? "Published animation settings" : "Saved animation draft",
        "Animation Center",
        `Enabled: ${config.enabled}, Default: ${config.defaultType}`,
        user?.email || "admin"
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const toggles: { key: keyof AnimationConfig; label: string }[] = [
    { key: "enabled", label: "Enable Global Animations" },
    { key: "smoothScroll", label: "Smooth Scrolling" },
    { key: "customCursor", label: "Custom Desktop Cursor" },
    { key: "parallax", label: "Parallax Effects" },
    { key: "pageTransitions", label: "Page Transitions" },
    { key: "scrollReveal", label: "Scroll-Triggered Reveals" },
  ];

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Animation Control Center</h1>
            <p className="text-sm opacity-70">
              Fine-tune global motion, easing, duration, and scroll trigger thresholds.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setConfig(DEFAULT_ANIMATION_CONFIG)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            <button
              type="button"
              onClick={() => handleSave(false)}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Save Draft</span>
            </button>
            <button
              type="button"
              onClick={() => handleSave(true)}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white"
            >
              {saved && <Check className="h-3.5 w-3.5" />}
              <span>{saved ? "Published" : "Save & Publish"}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-3">
              <h2 className="font-bold">Global Motion Toggles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {toggles.map((t) => (
                  <label
                    key={t.key}
                    className="flex items-center justify-between rounded-lg border border-slate-800 p-3 text-xs font-medium cursor-pointer"
                  >
                    <span>{t.label}</span>
                    <input
                      type="checkbox"
                      checked={Boolean(config[t.key])}
                      onChange={(e) => setConfig({ ...config, [t.key]: e.target.checked })}
                      className="accent-[#4169FF]"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
              <h2 className="font-bold">Timing & Easing Parameters</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs opacity-70 mb-1">Default Animation Type</label>
                  <select
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
                    value={config.defaultType}
                    onChange={(e) =>
                      setConfig({ ...config, defaultType: e.target.value as AnimationType })
                    }
                  >
                    {ANIM_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs opacity-70 mb-1">Easing Curve</label>
                  <select
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
                    value={config.easing}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        easing: e.target.value as AnimationConfig["easing"],
                      })
                    }
                  >
                    <option value="easeOut">Ease Out</option>
                    <option value="easeInOut">Ease In-Out</option>
                    <option value="spring">Spring Physics</option>
                    <option value="linear">Linear</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs opacity-70 mb-1">
                    Duration ({config.duration}s)
                  </label>
                  <input
                    type="range"
                    min={0.2}
                    max={1.5}
                    step={0.05}
                    value={config.duration}
                    onChange={(e) => setConfig({ ...config, duration: Number(e.target.value) })}
                    className="w-full accent-[#4169FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs opacity-70 mb-1">
                    Stagger Interval ({config.staggerInterval}s)
                  </label>
                  <input
                    type="range"
                    min={0.02}
                    max={0.25}
                    step={0.01}
                    value={config.staggerInterval}
                    onChange={(e) =>
                      setConfig({ ...config, staggerInterval: Number(e.target.value) })
                    }
                    className="w-full accent-[#4169FF]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-sm">Motion Live Preview</h2>
                <button
                  type="button"
                  onClick={() => setPreviewKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Play className="h-3 w-3" /> Replay
                </button>
              </div>
              <div className="h-56 rounded-xl border border-slate-800 bg-[#080B16] flex items-center justify-center p-6 overflow-hidden">
                <motion.div
                  key={previewKey}
                  initial={
                    config.enabled
                      ? config.defaultType === "scale"
                        ? { opacity: 0, scale: 0.85 }
                        : config.defaultType === "blur"
                          ? { opacity: 0, filter: "blur(12px)", y: 16 }
                          : config.defaultType === "rotate"
                            ? { opacity: 0, rotate: -6, y: 20 }
                            : { opacity: 0, y: 28 }
                      : false
                  }
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)", rotate: 0, y: 0 }}
                  transition={
                    config.easing === "spring"
                      ? { type: "spring", stiffness: 120, damping: 18 }
                      : { duration: config.duration, delay: config.delay }
                  }
                  className="rounded-xl border border-white/10 bg-[#10172A] p-5 text-center space-y-2 max-w-xs"
                >
                  <p className="text-sm font-bold text-white">WEZTURN Motion Card</p>
                  <p className="text-xs text-slate-400">
                    Type: {config.defaultType} · {config.duration}s
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
