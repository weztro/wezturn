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

export default function AdminPagesManagerPage() {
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
        "Updated About & Legal pages",
        "Pages Manager",
        "Saved About, Privacy Policy, and Terms content.",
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
      <div className="max-w-4xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Pages Manager</h1>
            <p className="text-sm opacity-70">
              Edit About page storytelling and Legal page HTML/text content.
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

        <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <h2 className="font-bold text-lg">/about Page Content</h2>
          <div>
            <label className="block text-xs opacity-70 mb-1">Headline</label>
            <input
              className={inputClass}
              value={form.about.headline}
              onChange={(e) => setForm({ ...form, about: { ...form.about, headline: e.target.value } })}
            />
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">Introduction</label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.about.intro}
              onChange={(e) => setForm({ ...form, about: { ...form.about, intro: e.target.value } })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs opacity-70 mb-1">Vision</label>
              <textarea
                rows={3}
                className={inputClass}
                value={form.about.vision}
                onChange={(e) => setForm({ ...form, about: { ...form.about, vision: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs opacity-70 mb-1">Mission</label>
              <textarea
                rows={3}
                className={inputClass}
                value={form.about.mission}
                onChange={(e) => setForm({ ...form, about: { ...form.about, mission: e.target.value } })}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">Our Journey</label>
            <textarea
              rows={2}
              className={inputClass}
              value={form.about.journey}
              onChange={(e) => setForm({ ...form, about: { ...form.about, journey: e.target.value } })}
            />
          </div>
        </section>

        <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <h2 className="font-bold text-lg">Legal Pages (HTML Supported)</h2>
          <div>
            <label className="block text-xs opacity-70 mb-1">/privacy-policy</label>
            <textarea
              rows={5}
              className={`${inputClass} font-mono text-xs`}
              value={form.legal.privacyPolicy}
              onChange={(e) =>
                setForm({ ...form, legal: { ...form.legal, privacyPolicy: e.target.value } })
              }
            />
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">/terms-and-conditions</label>
            <textarea
              rows={5}
              className={`${inputClass} font-mono text-xs`}
              value={form.legal.termsAndConditions}
              onChange={(e) =>
                setForm({ ...form, legal: { ...form.legal, termsAndConditions: e.target.value } })
              }
            />
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
