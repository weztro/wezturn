"use client";

import { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  deleteTechnology,
  getTechnologies,
  saveTechnology,
} from "@/lib/firestore/cmsService";
import type { TechCategory, TechnologyItem } from "@/types/cms";

const CATS: TechCategory[] = [
  "Frontend",
  "Backend",
  "Mobile",
  "Database",
  "Cloud & Deployment",
  "Design",
];

export default function AdminTechnologiesPage() {
  const [items, setItems] = useState<TechnologyItem[]>([]);
  const [editing, setEditing] = useState<TechnologyItem | null>(null);

  const load = () => getTechnologies(false).then(setItems);
  useEffect(() => {
    load();
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    await saveTechnology(editing);
    setEditing(null);
    load();
  };

  const inputClass =
    "w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-sm outline-none focus:border-[#4169FF]";

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Technologies Manager</h1>
            <p className="text-sm opacity-70">Configure technologies displayed in the stack showcase.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: `tech-${Date.now()}`,
                name: "",
                category: "Frontend",
                icon: "Code2",
                color: "#30D5E8",
                order: items.length,
                published: true,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Technology
          </button>
        </div>

        {editing && (
          <div className="rounded-xl border border-[#4169FF]/40 bg-slate-900/60 p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <input
                className={inputClass}
                placeholder="Name (e.g., Next.js)"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              />
              <select
                className={inputClass}
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as TechCategory })
                }
              >
                {CATS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                className={inputClass}
                placeholder="Icon (e.g., Layers, Server)"
                value={editing.icon}
                onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
              />
              <input
                type="color"
                className="h-10 w-full rounded-lg bg-transparent border border-slate-800"
                value={editing.color}
                onChange={(e) => setEditing({ ...editing, color: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-2">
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
                <Save className="h-3.5 w-3.5" /> Save
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4"
            >
              <div>
                <p className="font-bold text-sm">{item.name}</p>
                <p className="text-xs opacity-60">{item.category}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="rounded border border-slate-800 px-2.5 py-1 text-xs"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteTechnology(item.id);
                    load();
                  }}
                  className="p-1.5 rounded border border-slate-800 text-rose-400"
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
