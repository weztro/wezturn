"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Copy, Eye, EyeOff, Plus, Save, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  deleteService,
  getServices,
  logAdminActivity,
  saveService,
} from "@/lib/firestore/cmsService";
import type { ServiceItem } from "@/types/cms";
import { slugify } from "@/lib/utils";

export default function AdminServicesPage() {
  const { user } = useAdminAuth();
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [editing, setEditing] = useState<ServiceItem | null>(null);

  const load = () => getServices(false).then(setItems);
  useEffect(() => {
    load();
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    const item = {
      ...editing,
      slug: editing.slug || slugify(editing.title),
    };
    await saveService(item);
    await logAdminActivity("Saved service", "Services", item.title, user?.email || "admin");
    setEditing(null);
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    await deleteService(id);
    await logAdminActivity("Deleted service", "Services", id, user?.email || "admin");
    load();
  };

  const handleDuplicate = async (item: ServiceItem) => {
    const copy: ServiceItem = {
      ...item,
      id: `srv-${Date.now()}`,
      title: `${item.title} (Copy)`,
      slug: `${item.slug}-copy-${Date.now().toString().slice(-4)}`,
      published: false,
      order: items.length,
    };
    await saveService(copy);
    load();
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const a = { ...items[idx], order: target };
    const b = { ...items[target], order: idx };
    await Promise.all([saveService(a), saveService(b)]);
    load();
  };

  const inputClass =
    "w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-sm outline-none focus:border-[#4169FF]";

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Services Manager</h1>
            <p className="text-sm opacity-70">Add, edit, reorder, duplicate, or publish services.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: `srv-${Date.now()}`,
                slug: "",
                title: "",
                shortDescription: "",
                fullDescription: "",
                icon: "Code2",
                features: ["Responsive Design", "Modern Architecture"],
                technologies: ["Next.js", "TypeScript"],
                ctaLabel: "Start Project",
                gradient: "from-[#4169FF]/20 to-[#30D5E8]/10",
                order: items.length,
                published: true,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> New Service
          </button>
        </div>

        {editing && (
          <div className="rounded-xl border border-[#4169FF]/40 bg-slate-900/60 p-6 space-y-4">
            <h2 className="font-bold">Edit Service</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                className={inputClass}
                placeholder="Service Title"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Slug (auto-generated if blank)"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Lucide Icon Name (e.g., Globe, Code2, Smartphone)"
                value={editing.icon}
                onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="CTA Label"
                value={editing.ctaLabel}
                onChange={(e) => setEditing({ ...editing, ctaLabel: e.target.value })}
              />
            </div>
            <textarea
              rows={2}
              className={inputClass}
              placeholder="Short description"
              value={editing.shortDescription}
              onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
            />
            <textarea
              rows={3}
              className={inputClass}
              placeholder="Full description"
              value={editing.fullDescription}
              onChange={(e) => setEditing({ ...editing, fullDescription: e.target.value })}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                className={inputClass}
                placeholder="Features (comma separated)"
                value={editing.features.join(", ")}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    features: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
              />
              <input
                className={inputClass}
                placeholder="Technologies (comma separated)"
                value={editing.technologies.join(", ")}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                <span>Published</span>
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-slate-700 px-4 py-2 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Save className="h-3.5 w-3.5" /> Save Service
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{item.title}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      item.published
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {item.published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="text-xs opacity-65 truncate max-w-xl">{item.shortDescription}</p>
              </div>

              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => move(idx, -1)} className="p-2 rounded border border-slate-800">
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => move(idx, 1)} className="p-2 rounded border border-slate-800">
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await saveService({ ...item, published: !item.published });
                    load();
                  }}
                  className="p-2 rounded border border-slate-800"
                  title="Toggle Publish"
                >
                  {item.published ? <Eye className="h-3.5 w-3.5 text-emerald-400" /> : <EyeOff className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleDuplicate(item)}
                  className="p-2 rounded border border-slate-800"
                  title="Duplicate"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="rounded border border-slate-800 px-3 py-1.5 text-xs font-medium hover:border-[#4169FF]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded border border-slate-800 text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
