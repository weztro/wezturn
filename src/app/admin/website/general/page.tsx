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

export default function AdminWebsiteGeneralPage() {
  const { user } = useAdminAuth();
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
      }
      await logAdminActivity(
        publishNow ? "Updated & published general settings" : "Saved general draft",
        "Website General",
        "Updated hero, trust stats, process, CTA, or contact details.",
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

  if (loading) {
    return (
      <AdminShell>
        <div className="py-12 text-center text-sm opacity-70">Loading settings...</div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="space-y-8 max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">General Content & Contact</h1>
            <p className="text-sm opacity-70">
              Edit hero copy, trust statistics, process steps, final CTA, and contact settings.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSave(false)}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold hover:border-[#4169FF]"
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
              {saved ? <Check className="h-3.5 w-3.5" /> : null}
              <span>{saved ? "Saved & Published" : "Save & Publish"}</span>
            </button>
          </div>
        </div>

        {/* Hero */}
        <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <h2 className="font-bold text-lg">Hero Section</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs opacity-70 mb-1">Badge</label>
              <input
                className={inputClass}
                value={form.hero.badge}
                onChange={(e) => setForm({ ...form, hero: { ...form.hero, badge: e.target.value } })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs opacity-70 mb-1">Headline</label>
              <input
                className={inputClass}
                value={form.hero.headline}
                onChange={(e) => setForm({ ...form, hero: { ...form.hero, headline: e.target.value } })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs opacity-70 mb-1">Subheadline</label>
              <textarea
                rows={2}
                className={inputClass}
                value={form.hero.subheadline}
                onChange={(e) => setForm({ ...form, hero: { ...form.hero, subheadline: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs opacity-70 mb-1">Primary CTA Label</label>
              <input
                className={inputClass}
                value={form.hero.primaryCtaLabel}
                onChange={(e) => setForm({ ...form, hero: { ...form.hero, primaryCtaLabel: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs opacity-70 mb-1">Secondary CTA Label</label>
              <input
                className={inputClass}
                value={form.hero.secondaryCtaLabel}
                onChange={(e) => setForm({ ...form, hero: { ...form.hero, secondaryCtaLabel: e.target.value } })}
              />
            </div>
          </div>
        </section>

        {/* Trust & Stats */}
        <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg">Trust & Statistics</h2>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  trust: {
                    ...form.trust,
                    stats: [
                      ...form.trust.stats,
                      { id: `stat-${Date.now()}`, label: "New Metric", value: "0", suffix: "+" },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 text-xs text-[#30D5E8]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Stat
            </button>
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">Headline</label>
            <input
              className={inputClass}
              value={form.trust.headline}
              onChange={(e) => setForm({ ...form, trust: { ...form.trust, headline: e.target.value } })}
            />
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">Description</label>
            <textarea
              rows={2}
              className={inputClass}
              value={form.trust.description}
              onChange={(e) => setForm({ ...form, trust: { ...form.trust, description: e.target.value } })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {form.trust.stats.map((st, idx) => (
              <div key={st.id} className="rounded-lg border border-slate-800 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">Stat #{idx + 1}</span>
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
                    className="text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  className={inputClass}
                  placeholder="Label"
                  value={st.label}
                  onChange={(e) => {
                    const stats = [...form.trust.stats];
                    stats[idx] = { ...st, label: e.target.value };
                    setForm({ ...form, trust: { ...form.trust, stats } });
                  }}
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className={inputClass}
                    placeholder="Value"
                    value={st.value}
                    onChange={(e) => {
                      const stats = [...form.trust.stats];
                      stats[idx] = { ...st, value: e.target.value };
                      setForm({ ...form, trust: { ...form.trust, stats } });
                    }}
                  />
                  <input
                    className={inputClass}
                    placeholder="Suffix (+)"
                    value={st.suffix}
                    onChange={(e) => {
                      const stats = [...form.trust.stats];
                      stats[idx] = { ...st, suffix: e.target.value };
                      setForm({ ...form, trust: { ...form.trust, stats } });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Info */}
        <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <h2 className="font-bold text-lg">Contact Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs opacity-70 mb-1">Email</label>
              <input
                className={inputClass}
                value={form.contact.email}
                onChange={(e) => setForm({ ...form, contact: { ...form.contact, email: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs opacity-70 mb-1">Phone</label>
              <input
                className={inputClass}
                value={form.contact.phone}
                onChange={(e) => setForm({ ...form, contact: { ...form.contact, phone: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs opacity-70 mb-1">WhatsApp</label>
              <input
                className={inputClass}
                value={form.contact.whatsapp}
                onChange={(e) => setForm({ ...form, contact: { ...form.contact, whatsapp: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs opacity-70 mb-1">Location</label>
              <input
                className={inputClass}
                value={form.contact.location}
                onChange={(e) => setForm({ ...form, contact: { ...form.contact, location: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs opacity-70 mb-1">Business Hours</label>
              <input
                className={inputClass}
                value={form.contact.businessHours}
                onChange={(e) => setForm({ ...form, contact: { ...form.contact, businessHours: e.target.value } })}
              />
            </div>
            <div className="flex items-center gap-3 pt-5">
              <input
                id="form-enabled"
                type="checkbox"
                checked={form.contact.formEnabled}
                onChange={(e) =>
                  setForm({ ...form, contact: { ...form.contact, formEnabled: e.target.checked } })
                }
              />
              <label htmlFor="form-enabled" className="text-sm">
                Enable Public Enquiry Form
              </label>
            </div>
          </div>
        </section>

        {/* Final CTA & Maintenance */}
        <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <h2 className="font-bold text-lg">Final CTA & Site Status</h2>
          <div>
            <label className="block text-xs opacity-70 mb-1">CTA Headline</label>
            <input
              className={inputClass}
              value={form.finalCta.headline}
              onChange={(e) => setForm({ ...form, finalCta: { ...form.finalCta, headline: e.target.value } })}
            />
          </div>
          <div>
            <label className="block text-xs opacity-70 mb-1">CTA Description</label>
            <textarea
              rows={2}
              className={inputClass}
              value={form.finalCta.description}
              onChange={(e) => setForm({ ...form, finalCta: { ...form.finalCta, description: e.target.value } })}
            />
          </div>
          <label className="flex items-center gap-3 text-sm pt-2">
            <input
              type="checkbox"
              checked={form.maintenanceMode}
              onChange={(e) => setForm({ ...form, maintenanceMode: e.target.checked })}
            />
            <span>Enable Maintenance Mode (hides public site behind maintenance screen)</span>
          </label>
        </section>
      </div>
    </AdminShell>
  );
}
