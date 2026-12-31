"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, RotateCcw, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useSite } from "@/context/SiteContext";
import {
  getThemeConfig,
  logAdminActivity,
  saveThemeConfig,
} from "@/lib/firestore/cmsService";
import {
  DEFAULT_DARK_THEME,
  DEFAULT_LIGHT_THEME,
} from "@/constants/defaultData";
import type { ThemeConfig } from "@/types/cms";

export default function AdminThemeCustomizerPage() {
  const { user } = useAdminAuth();
  const { refreshSiteData } = useSite();
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_DARK_THEME);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getThemeConfig("draft").then(setTheme);
  }, []);

  const handleSave = async (publishNow = false) => {
    setSaving(true);
    try {
      await saveThemeConfig(theme, "draft");
      if (publishNow) {
        await saveThemeConfig(theme, "published");
        await refreshSiteData("published");
      }
      await logAdminActivity(
        publishNow ? "Published theme" : "Saved theme draft",
        "Theme Customizer",
        `Mode: ${theme.mode}, Primary: ${theme.primaryColor}`,
        user?.email || "admin"
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const colorFields: { key: keyof ThemeConfig; label: string }[] = [
    { key: "primaryColor", label: "Primary Color" },
    { key: "secondaryColor", label: "Secondary Color" },
    { key: "accentColor", label: "Accent Color" },
    { key: "backgroundColor", label: "Background Color" },
    { key: "surfaceColor", label: "Surface Color" },
    { key: "textColor", label: "Text Color" },
    { key: "mutedTextColor", label: "Muted Text Color" },
    { key: "gradientFrom", label: "Gradient Start" },
    { key: "gradientVia", label: "Gradient Middle" },
    { key: "gradientTo", label: "Gradient End" },
    { key: "buttonBg", label: "Button Background" },
    { key: "buttonText", label: "Button Text" },
  ];

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Theme Customizer</h1>
            <p className="text-sm opacity-70">
              Customize colors, gradients, cards, radius, and shadows. Changes stay in draft until published.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTheme(DEFAULT_DARK_THEME)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Dark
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
              <span>{saved ? "Published Live!" : "Publish Theme"}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
              <h2 className="font-bold">Theme Mode Preset</h2>
              <div className="flex flex-wrap gap-2">
                {(["dark", "light", "custom"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      if (m === "dark") setTheme(DEFAULT_DARK_THEME);
                      else if (m === "light") setTheme(DEFAULT_LIGHT_THEME);
                      else setTheme({ ...theme, mode: "custom" });
                    }}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold capitalize border ${
                      theme.mode === m
                        ? "bg-[#4169FF] text-white border-transparent"
                        : "border-slate-700"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
              <h2 className="font-bold">Color Palette & Gradients</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {colorFields.map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 p-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium">{label}</p>
                      <p className="text-[11px] font-mono opacity-60">
                        {String(theme[key])}
                      </p>
                    </div>
                    <input
                      type="color"
                      value={
                        String(theme[key]).startsWith("#")
                          ? String(theme[key])
                          : "#4169FF"
                      }
                      onChange={(e) =>
                        setTheme({ ...theme, [key]: e.target.value, mode: "custom" })
                      }
                      className="h-8 w-10 rounded cursor-pointer bg-transparent border-0"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs opacity-70 mb-1">Border Radius</label>
                <select
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
                  value={theme.borderRadius}
                  onChange={(e) =>
                    setTheme({
                      ...theme,
                      borderRadius: e.target.value as ThemeConfig["borderRadius"],
                    })
                  }
                >
                  <option value="none">None (0px)</option>
                  <option value="sm">Small</option>
                  <option value="md">Medium</option>
                  <option value="lg">Large</option>
                  <option value="xl">Extra Large</option>
                  <option value="2xl">2XL</option>
                </select>
              </div>
              <div>
                <label className="block text-xs opacity-70 mb-1">Shadow Intensity</label>
                <select
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
                  value={theme.shadowIntensity}
                  onChange={(e) =>
                    setTheme({
                      ...theme,
                      shadowIntensity: e.target.value as ThemeConfig["shadowIntensity"],
                    })
                  }
                >
                  <option value="none">None</option>
                  <option value="subtle">Subtle</option>
                  <option value="medium">Medium</option>
                  <option value="strong">Strong</option>
                </select>
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-xl border border-slate-800/80 p-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-70">
                Live Theme Preview
              </p>
              <div
                className="p-6 space-y-5 border transition-all"
                style={{
                  backgroundColor: theme.backgroundColor,
                  color: theme.textColor,
                  borderColor: theme.borderColor,
                  borderRadius:
                    theme.borderRadius === "none"
                      ? "0px"
                      : theme.borderRadius === "sm"
                        ? "6px"
                        : theme.borderRadius === "md"
                          ? "10px"
                          : "16px",
                }}
              >
                <span
                  className="inline-block rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{
                    backgroundColor: `${theme.primaryColor}25`,
                    color: theme.accentColor,
                  }}
                >
                  WEZTURN Studio
                </span>
                <h3
                  className="text-2xl font-bold"
                  style={{
                    background: `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientVia}, ${theme.gradientTo})`,
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  Turning Ideas Into Digital Experiences.
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: theme.mutedTextColor }}>
                  Preview how your cards, typography, and accent gradients appear on the public website.
                </p>
                <div
                  className="p-4 border"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.borderColor,
                    borderRadius: "12px",
                  }}
                >
                  <p className="text-sm font-semibold">Sample Service Card</p>
                  <p className="text-xs mt-1" style={{ color: theme.mutedTextColor }}>
                    Interactive surface styling & border contrast.
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-full px-5 py-2.5 text-xs font-semibold"
                  style={{
                    background: `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
                    color: theme.buttonText,
                  }}
                >
                  Start a Project
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
