"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, Plus, Save, Star, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  deleteTestimonial,
  getTestimonials,
  logAdminActivity,
  saveTestimonial,
} from "@/lib/firestore/cmsService";
import type { TestimonialItem } from "@/types/cms";

export default function AdminTestimonialsPage() {
  const { user } = useAdminAuth();
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [editing, setEditing] = useState<TestimonialItem | null>(null);

  const load = () => getTestimonials(false).then(setItems);
  useEffect(() => {
    load();
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    await saveTestimonial(editing);
    await logAdminActivity(
      "Saved testimonial",
      "Testimonials",
      editing.clientName,
      user?.email || "admin"
    );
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
            <h1 className="text-2xl font-bold">Testimonials Manager</h1>
            <p className="text-sm opacity-70">
              Add verified client reviews. Only published testimonials appear on the public site.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: `test-${Date.now()}`,
                clientName: "",
                designation: "",
                company: "",
                profileImage: "",
                feedback: "",
                rating: 5,
                published: true,
                order: items.length,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Testimonial
          </button>
        </div>

        {editing && (
          <div className="rounded-xl border border-[#4169FF]/40 bg-slate-900/60 p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                className={inputClass}
                placeholder="Client Name"
                value={editing.clientName}
                onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Designation (e.g., Founder)"
                value={editing.designation}
                onChange={(e) => setEditing({ ...editing, designation: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Company"
                value={editing.company}
                onChange={(e) => setEditing({ ...editing, company: e.target.value })}
              />
              <input
                type="number"
                min={1}
                max={5}
                className={inputClass}
                placeholder="Rating (1-5)"
                value={editing.rating}
                onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}
              />
            </div>
            <textarea
              rows={3}
              className={inputClass}
              placeholder="Client feedback quote..."
              value={editing.feedback}
              onChange={(e) => setEditing({ ...editing, feedback: e.target.value })}
            />
            <div className="flex items-center justify-between">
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
                  <Save className="h-3.5 w-3.5" /> Save
                </button>
              </div>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-10 text-center text-sm opacity-65">
            No testimonials added yet. Click “Add Testimonial” to publish verified client feedback.
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{item.clientName}</span>
                    <span className="text-xs opacity-60">
                      {item.designation} · {item.company}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-xs text-amber-400">
                      <Star className="h-3 w-3 fill-amber-400" /> {item.rating}
                    </span>
                  </div>
                  <p className="text-xs opacity-70 max-w-xl truncate">“{item.feedback}”</p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={async () => {
                      await saveTestimonial({ ...item, published: !item.published });
                      load();
                    }}
                    className="p-2 rounded border border-slate-800"
                  >
                    {item.published ? <Eye className="h-3.5 w-3.5 text-emerald-400" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(item)}
                    className="rounded border border-slate-800 px-3 py-1.5 text-xs"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!confirm("Delete testimonial?")) return;
                      await deleteTestimonial(item.id);
                      load();
                    }}
                    className="p-2 rounded border border-slate-800 text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
