"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useSite } from "@/context/SiteContext";
import {
  getThemeConfig,
  logAdminActivity,
  saveThemeConfig,
} from "@/lib/firestore/cmsService";
import { DEFAULT_DARK_THEME } from "@/constants/defaultData";
import type { ThemeConfig } from "@/types/cms";

const FONT_OPTIONS = [
  { label: "Inter (Clean Geometric)", value: "var(--font-inter), system-ui, sans-serif" },
  { label: "Plus Jakarta Sans", value: "var(--font-plus-jakarta), system-ui, sans-serif" },
  { label: "Space Grotesk", value: "var(--font-space-grotesk), system-ui, sans-serif" },
  { label: "JetBrains Mono", value: "var(--font-jetbrains-mono), monospace" },
  { label: "System UI", value: "system-ui, -apple-system, sans-serif" },
];

export default function AdminTypographyPage() {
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
        publishNow ? "Published typography settings" : "Saved typography draft",
        "Typography",
        `Base size: ${theme.baseFontSize}px`,
        user?.email || "admin"
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell>
      <div className="max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Typography & Spacing</h1>
            <p className="text-sm opacity-70">
              Configure body fonts, display fonts, base font size, and spacing scale.
            </p>
          </div>
          <div className="flex gap-2">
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

        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-5">
          <div>
            <label className="block text-xs opacity-70 mb-1.5">Heading Font Family</label>
            <select
              className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-sm"
              value={theme.headingFontFamily}
              onChange={(e) => setTheme({ ...theme, headingFontFamily: e.target.value })}
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.label} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs opacity-70 mb-1.5">Body Font Family</label>
            <select
              className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-sm"
              value={theme.fontFamily}
              onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.label} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs opacity-70 mb-1.5">
              Base Font Size ({theme.baseFontSize}px)
            </label>
            <input
              type="range"
              min={14}
              max={19}
              step={1}
              value={theme.baseFontSize}
              onChange={(e) => setTheme({ ...theme, baseFontSize: Number(e.target.value) })}
              className="w-full accent-[#4169FF]"
            />
          </div>

          <div>
            <label className="block text-xs opacity-70 mb-1.5">Global Spacing</label>
            <select
              className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-sm"
              value={theme.globalSpacing}
              onChange={(e) =>
                setTheme({ ...theme, globalSpacing: e.target.value as ThemeConfig["globalSpacing"] })
              }
            >
              <option value="compact">Compact</option>
              <option value="comfortable">Comfortable</option>
              <option value="spacious">Spacious</option>
            </select>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
