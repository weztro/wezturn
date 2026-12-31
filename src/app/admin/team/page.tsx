"use client";

import { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  deleteTeamMember,
  getTeamMembers,
  saveTeamMember,
} from "@/lib/firestore/cmsService";
import type { TeamMember } from "@/types/cms";

export default function AdminTeamPage() {
  const [items, setItems] = useState<TeamMember[]>([]);
  const [editing, setEditing] = useState<TeamMember | null>(null);

  const load = () => getTeamMembers(false).then(setItems);
  useEffect(() => {
    load();
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    await saveTeamMember(editing);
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
            <h1 className="text-2xl font-bold">Team Members</h1>
            <p className="text-sm opacity-70">Manage team profiles shown on the /about page.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: `team-${Date.now()}`,
                name: "",
                role: "",
                bio: "",
                avatar: "",
                order: items.length,
                published: true,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Member
          </button>
        </div>

        {editing && (
          <div className="rounded-xl border border-[#4169FF]/40 bg-slate-900/60 p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                className={inputClass}
                placeholder="Full Name"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Role / Title"
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
              />
              <input
                className={`${inputClass} sm:col-span-2`}
                placeholder="Avatar Image URL (optional)"
                value={editing.avatar}
                onChange={(e) => setEditing({ ...editing, avatar: e.target.value })}
              />
            </div>
            <textarea
              rows={3}
              className={inputClass}
              placeholder="Short bio"
              value={editing.bio}
              onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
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
                <Save className="h-3.5 w-3.5" /> Save Member
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4"
            >
              <div>
                <p className="font-bold">{item.name}</p>
                <p className="text-xs opacity-65">{item.role}</p>
              </div>
              <div className="flex gap-2">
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
                    if (!confirm("Remove team member?")) return;
                    await deleteTeamMember(item.id);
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
