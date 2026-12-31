"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  getSiteSettings,
  logAdminActivity,
  saveSiteSettings,
} from "@/lib/firestore/cmsService";
import { DEFAULT_SITE_SETTINGS } from "@/constants/defaultData";
import type { SiteSettings } from "@/types/cms";

export default function AdminSocialLinksPage() {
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
        "Updated social links",
        "Social Links",
        `${form.socialLinks.length} links configured`,
        user?.email || "admin"
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-sm outline-none focus:border-[#4169FF]";

  return (
    <AdminShell>
      <div className="max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Social Links</h1>
            <p className="text-sm opacity-70">Manage social channels shown in footer and contact page.</p>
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
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  socialLinks: [
                    ...form.socialLinks,
                    { id: `soc-${Date.now()}`, platform: "YouTube", url: "https://", visible: true },
                  ],
                })
              }
              className="inline-flex items-center gap-1 text-xs text-[#30D5E8]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Channel
            </button>
          </div>
          <div className="space-y-3">
            {form.socialLinks.map((soc, idx) => (
              <div key={soc.id} className="grid grid-cols-12 gap-2 items-center">
                <input
                  className={`${inputClass} col-span-4`}
                  value={soc.platform}
                  onChange={(e) => {
                    const socialLinks = [...form.socialLinks];
                    socialLinks[idx] = { ...soc, platform: e.target.value };
                    setForm({ ...form, socialLinks });
                  }}
                />
                <input
                  className={`${inputClass} col-span-6`}
                  value={soc.url}
                  onChange={(e) => {
                    const socialLinks = [...form.socialLinks];
                    socialLinks[idx] = { ...soc, url: e.target.value };
                    setForm({ ...form, socialLinks });
                  }}
                />
                <input
                  type="checkbox"
                  checked={soc.visible}
                  onChange={(e) => {
                    const socialLinks = [...form.socialLinks];
                    socialLinks[idx] = { ...soc, visible: e.target.checked };
                    setForm({ ...form, socialLinks });
                  }}
                  className="col-span-1 justify-self-center"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      socialLinks: form.socialLinks.filter((s) => s.id !== soc.id),
                    })
                  }
                  className="col-span-1 justify-self-center text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
