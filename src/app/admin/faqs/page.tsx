"use client";

import { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { deleteFaq, getFaqs, saveFaq } from "@/lib/firestore/cmsService";
import type { FaqItem } from "@/types/cms";

export default function AdminFaqsPage() {
  const [items, setItems] = useState<FaqItem[]>([]);
  const [editing, setEditing] = useState<FaqItem | null>(null);

  const load = () => getFaqs(false).then(setItems);
  useEffect(() => {
    load();
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    await saveFaq(editing);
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
            <h1 className="text-2xl font-bold">FAQ Manager</h1>
            <p className="text-sm opacity-70">Create and manage frequently asked questions.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: `faq-${Date.now()}`,
                question: "",
                answer: "",
                category: "General",
                order: items.length,
                published: true,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add FAQ
          </button>
        </div>

        {editing && (
          <div className="rounded-xl border border-[#4169FF]/40 bg-slate-900/60 p-6 space-y-4">
            <input
              className={inputClass}
              placeholder="Question"
              value={editing.question}
              onChange={(e) => setEditing({ ...editing, question: e.target.value })}
            />
            <textarea
              rows={3}
              className={inputClass}
              placeholder="Answer"
              value={editing.answer}
              onChange={(e) => setEditing({ ...editing, answer: e.target.value })}
            />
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
                <Save className="h-3.5 w-3.5" /> Save FAQ
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4"
            >
              <div className="space-y-1">
                <p className="font-bold text-sm">{item.question}</p>
                <p className="text-xs opacity-65">{item.answer}</p>
              </div>
              <div className="flex gap-1.5 shrink-0">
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
                    if (!confirm("Delete FAQ?")) return;
                    await deleteFaq(item.id);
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
      </div>
    </AdminShell>
  );
}
