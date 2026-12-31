"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Check, Eye, EyeOff, GripVertical, Loader2, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useSite } from "@/context/SiteContext";
import {
  getSectionsConfig,
  logAdminActivity,
  saveSectionsConfig,
} from "@/lib/firestore/cmsService";
import { DEFAULT_SECTIONS } from "@/constants/defaultData";
import type { AnimationType, SectionConfig } from "@/types/cms";

export default function AdminSectionsPage() {
  const { user } = useAdminAuth();
  const { refreshSiteData } = useSite();
  const [sections, setSections] = useState<SectionConfig[]>(DEFAULT_SECTIONS);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSectionsConfig("draft").then(setSections);
  }, []);

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= sections.length) return;
    const copy = [...sections];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    setSections(copy.map((s, i) => ({ ...s, order: i })));
  };

  const updateSection = (id: string, patch: Partial<SectionConfig>) => {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const handleSave = async (publishNow = false) => {
    setSaving(true);
    try {
      await saveSectionsConfig(sections, "draft");
      if (publishNow) {
        await saveSectionsConfig(sections, "published");
        await refreshSiteData("published");
      }
      await logAdminActivity(
        publishNow ? "Published section order & config" : "Saved section draft",
        "Section Manager",
        `${sections.filter((s) => s.visible).length}/${sections.length} sections visible`,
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
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Section Manager</h1>
            <p className="text-sm opacity-70">
              Drag and drop to reorder homepage sections, toggle visibility, and configure per-section animations.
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

        <div className="space-y-3">
          {sections.map((sec, idx) => (
            <div
              key={sec.id}
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null && dragIdx !== idx) {
                  moveItem(dragIdx, idx);
                }
                setDragIdx(null);
              }}
              className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <GripVertical className="h-4 w-4 opacity-50 cursor-grab" />
                  <span className="text-xs font-mono opacity-60">#{idx + 1}</span>
                  <h2 className="font-bold">{sec.label}</h2>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-mono">
                    {sec.key}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, idx - 1)}
                    className="p-1.5 rounded border border-slate-800 hover:border-[#4169FF]"
                    title="Move Up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, idx + 1)}
                    className="p-1.5 rounded border border-slate-800 hover:border-[#4169FF]"
                    title="Move Down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSection(sec.id, { visible: !sec.visible })}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      sec.visible
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {sec.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    <span>{sec.visible ? "Visible" : "Hidden"}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block opacity-60 mb-1">Section Title</label>
                  <input
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2"
                    value={sec.title}
                    onChange={(e) => updateSection(sec.id, { title: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block opacity-60 mb-1">Subtitle / Kicker</label>
                  <input
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2"
                    value={sec.subtitle}
                    onChange={(e) => updateSection(sec.id, { subtitle: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block opacity-60 mb-1">Animation Type</label>
                  <select
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2"
                    value={sec.animationType}
                    onChange={(e) =>
                      updateSection(sec.id, { animationType: e.target.value as AnimationType })
                    }
                  >
                    {["fade", "slide", "scale", "rotate", "stagger", "blur", "textReveal", "parallax"].map(
                      (a) => (
                        <option key={a} value={a}>{a}</option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="block opacity-60 mb-1">Duration (s)</label>
                  <input
                    type="number"
                    step={0.05}
                    min={0.1}
                    max={2}
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2"
                    value={sec.animationDuration}
                    onChange={(e) =>
                      updateSection(sec.id, { animationDuration: Number(e.target.value) })
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
