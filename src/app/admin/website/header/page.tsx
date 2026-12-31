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

export default function AdminHeaderConfigPage() {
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
        "Updated header navigation",
        "Header Config",
        `${form.header.navLinks.length} nav links`,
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
            <h1 className="text-2xl font-bold">Header Configuration</h1>
            <p className="text-sm opacity-70">
              Manage navigation links, CTA button, and theme toggle visibility.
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs opacity-70 mb-1">CTA Button Label</label>
              <input
                className={inputClass}
                value={form.header.ctaLabel}
                onChange={(e) => setForm({ ...form, header: { ...form.header, ctaLabel: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs opacity-70 mb-1">CTA Link</label>
              <input
                className={inputClass}
                value={form.header.ctaHref}
                onChange={(e) => setForm({ ...form, header: { ...form.header, ctaHref: e.target.value } })}
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={form.header.showThemeToggle}
              onChange={(e) =>
                setForm({ ...form, header: { ...form.header, showThemeToggle: e.target.checked } })
              }
            />
            <span>Show Dark/Light Theme Toggle in Header</span>
          </label>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold">Navigation Links</h2>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  header: {
                    ...form.header,
                    navLinks: [
                      ...form.header.navLinks,
                      { id: `nav-${Date.now()}`, label: "New Link", href: "/", visible: true },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 text-xs text-[#30D5E8]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Link
            </button>
          </div>
          <div className="space-y-3">
            {form.header.navLinks.map((link, idx) => (
              <div key={link.id} className="grid grid-cols-12 gap-2 items-center">
                <input
                  className={`${inputClass} col-span-5`}
                  value={link.label}
                  onChange={(e) => {
                    const navLinks = [...form.header.navLinks];
                    navLinks[idx] = { ...link, label: e.target.value };
                    setForm({ ...form, header: { ...form.header, navLinks } });
                  }}
                />
                <input
                  className={`${inputClass} col-span-5`}
                  value={link.href}
                  onChange={(e) => {
                    const navLinks = [...form.header.navLinks];
                    navLinks[idx] = { ...link, href: e.target.value };
                    setForm({ ...form, header: { ...form.header, navLinks } });
                  }}
                />
                <input
                  type="checkbox"
                  checked={link.visible}
                  onChange={(e) => {
                    const navLinks = [...form.header.navLinks];
                    navLinks[idx] = { ...link, visible: e.target.checked };
                    setForm({ ...form, header: { ...form.header, navLinks } });
                  }}
                  className="col-span-1 justify-self-center"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      header: {
                        ...form.header,
                        navLinks: form.header.navLinks.filter((l) => l.id !== link.id),
                      },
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

        {/* Visitor Scrolling Ticker Bar */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold">Visitor Scrolling Ticker Bar</h2>
              <p className="text-xs opacity-65">
                Auto-scrolling message strip displayed right below the Hero section.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  ticker: {
                    enabled: form.ticker?.enabled ?? true,
                    speed: form.ticker?.speed ?? 28,
                    messages: [...(form.ticker?.messages ?? []), "New Visitor Message"],
                  },
                })
              }
              className="inline-flex items-center gap-1 text-xs text-[#30D5E8]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Message
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <label className="flex items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={form.ticker?.enabled ?? true}
                onChange={(e) =>
                  setForm({
                    ...form,
                    ticker: {
                      enabled: e.target.checked,
                      speed: form.ticker?.speed ?? 28,
                      messages: form.ticker?.messages ?? [],
                    },
                  })
                }
              />
              <span>Enable Scrolling Ticker Bar</span>
            </label>
            <div>
              <label className="block text-xs opacity-70 mb-1">
                Scroll Duration ({form.ticker?.speed ?? 28}s)
              </label>
              <input
                type="range"
                min={10}
                max={60}
                step={2}
                value={form.ticker?.speed ?? 28}
                onChange={(e) =>
                  setForm({
                    ...form,
                    ticker: {
                      enabled: form.ticker?.enabled ?? true,
                      speed: Number(e.target.value),
                      messages: form.ticker?.messages ?? [],
                    },
                  })
                }
                className="w-full accent-[#4169FF]"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {(form.ticker?.messages ?? []).map((msg, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  className={inputClass}
                  value={msg}
                  onChange={(e) => {
                    const messages = [...(form.ticker?.messages ?? [])];
                    messages[idx] = e.target.value;
                    setForm({
                      ...form,
                      ticker: {
                        enabled: form.ticker?.enabled ?? true,
                        speed: form.ticker?.speed ?? 28,
                        messages,
                      },
                    });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      ticker: {
                        enabled: form.ticker?.enabled ?? true,
                        speed: form.ticker?.speed ?? 28,
                        messages: (form.ticker?.messages ?? []).filter((_, i) => i !== idx),
                      },
                    })
                  }
                  className="p-2 text-rose-400"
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
