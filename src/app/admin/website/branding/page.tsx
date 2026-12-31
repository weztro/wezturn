"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  getSiteSettings,
  logAdminActivity,
  saveSiteSettings,
} from "@/lib/firestore/cmsService";
import { DEFAULT_SITE_SETTINGS } from "@/constants/defaultData";
import type { SiteSettings } from "@/types/cms";

export default function AdminBrandingPage() {
  const { user } = useAdminAuth();
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSiteSettings("draft").then(setForm);
  }, []);

  const handleSave = async (publishNow = false) => {
    setSaving(true);
    try {
      await saveSiteSettings(form, "draft");
      if (publishNow) await saveSiteSettings(form, "published");
      await logAdminActivity(
        "Updated branding",
        "Branding",
        `Company: ${form.companyName}`,
        user?.email || "admin"
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#4169FF]";

  return (
    <AdminShell>
      <div className="max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Branding & Identity</h1>
            <p className="text-sm opacity-70">
              Manage company name, tagline, logo, and favicon URLs.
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

        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <div>
            <label className="block text-xs opacity-70 mb-1">Company Name</label>
            <input
              className={inputClass}
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">Tagline</label>
            <input
              className={inputClass}
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">
              Logo URL (paste URL from Media Library or leave blank for monogram)
            </label>
            <input
              className={inputClass}
              value={form.logoUrl}
              onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">Favicon URL</label>
            <input
              className={inputClass}
              value={form.faviconUrl}
              onChange={(e) => setForm({ ...form, faviconUrl: e.target.value })}
              placeholder="https://..."
            />
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
