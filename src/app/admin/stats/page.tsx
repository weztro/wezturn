"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useSite } from "@/context/SiteContext";
import {
  getSiteSettings,
  logAdminActivity,
  saveSiteSettings,
} from "@/lib/firestore/cmsService";
import { DEFAULT_SITE_SETTINGS } from "@/constants/defaultData";
import type { SiteSettings } from "@/types/cms";

export default function AdminStatsPage() {
  const { user } = useAdminAuth();
  const { refreshSiteData } = useSite();
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSiteSettings("draft")
      .then(setForm)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (publishNow = false) => {
    setSaving(true);
    try {
      await saveSiteSettings(form, "draft");
      if (publishNow) {
        await saveSiteSettings(form, "published");
        await refreshSiteData("published");
      }
      await logAdminActivity(
        publishNow ? "Published statistics" : "Saved statistics draft",
        "Trust & Stats",
        `${form.trust.stats.length} stat cards updated`,
        user?.email || "admin"
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#2563EB] focus:bg-white";

  return (
    <AdminShell>
      <div className="max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Trust & Statistics</h1>
            <p className="text-sm text-slate-500">
              Configure the intro section headline, description, and animated stat counters.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSave(false)}
              disabled={saving || loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Save Draft</span>
            </button>
            <button
              type="button"
              onClick={() => handleSave(true)}
              disabled={saving || loading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white"
            >
              {saved && <Check className="h-3.5 w-3.5" />}
              <span>{saved ? "Published Live!" : "Save & Publish"}</span>
            </button>
          </div>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Section Headline
            </label>
            <input
              className={inputClass}
              value={form.trust.headline}
              onChange={(e) =>
                setForm({ ...form, trust: { ...form.trust, headline: e.target.value } })
              }
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.trust.description}
              onChange={(e) =>
                setForm({ ...form, trust: { ...form.trust, description: e.target.value } })
              }
            />
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-bold">Statistic Cards</h2>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  trust: {
                    ...form.trust,
                    stats: [
                      ...form.trust.stats,
                      {
                        id: `stat-${Date.now()}`,
                        label: "New Metric",
                        value: "0",
                        suffix: "+",
                        isPlaceholder: false,
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Stat Card
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {form.trust.stats.map((st, idx) => (
              <div
                key={st.id}
                className="rounded-xl border border-slate-200 p-4 space-y-3 bg-slate-50/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">
                    Card #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        trust: {
                          ...form.trust,
                          stats: form.trust.stats.filter((s) => s.id !== st.id),
                        },
                      })
                    }
                    className="text-rose-600 hover:bg-rose-50 p-1 rounded"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Label</label>
                  <input
                    className={inputClass}
                    value={st.label}
                    onChange={(e) => {
                      const stats = [...form.trust.stats];
                      stats[idx] = { ...st, label: e.target.value };
                      setForm({ ...form, trust: { ...form.trust, stats } });
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Number / Value</label>
                    <input
                      className={inputClass}
                      value={st.value}
                      onChange={(e) => {
                        const stats = [...form.trust.stats];
                        stats[idx] = { ...st, value: e.target.value, isPlaceholder: false };
                        setForm({ ...form, trust: { ...form.trust, stats } });
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Suffix (+, %, etc.)</label>
                    <input
                      className={inputClass}
                      value={st.suffix}
                      onChange={(e) => {
                        const stats = [...form.trust.stats];
                        stats[idx] = { ...st, suffix: e.target.value };
                        setForm({ ...form, trust: { ...form.trust, stats } });
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
