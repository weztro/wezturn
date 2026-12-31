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

export default function AdminFooterConfigPage() {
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
        "Updated footer settings",
        "Footer Config",
        "Updated description and copyright text",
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
            <h1 className="text-2xl font-bold">Footer Configuration</h1>
            <p className="text-sm opacity-70">
              Customize footer description, copyright notice, and column visibility.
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
            <label className="block text-xs opacity-70 mb-1">Footer Description</label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.footer.description}
              onChange={(e) => setForm({ ...form, footer: { ...form.footer, description: e.target.value } })}
            />
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">Copyright Text</label>
            <input
              className={inputClass}
              value={form.footer.copyrightText}
              onChange={(e) =>
                setForm({ ...form, footer: { ...form.footer, copyrightText: e.target.value } })
              }
            />
          </div>
          <div className="flex flex-wrap gap-6 pt-2 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.footer.showNavigation}
                onChange={(e) =>
                  setForm({ ...form, footer: { ...form.footer, showNavigation: e.target.checked } })
                }
              />
              <span>Show Navigation Links</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.footer.showServices}
                onChange={(e) =>
                  setForm({ ...form, footer: { ...form.footer, showServices: e.target.checked } })
                }
              />
              <span>Show Services Links</span>
            </label>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
