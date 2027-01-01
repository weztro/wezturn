"use client";

import { useEffect, useState } from "react";
import { Copy, ExternalLink, Eye, EyeOff, Plus, Save, Star, Trash2, Upload } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { fileToCompressedBase64 } from "@/lib/imageBase64";
import {
  deleteProject,
  getProjects,
  logAdminActivity,
  saveProject,
} from "@/lib/firestore/cmsService";
import type { ProjectCategory, ProjectItem } from "@/types/cms";
import { slugify } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "Websites",
  "Web Applications",
  "Mobile Applications",
  "E-commerce",
  "Custom Software",
];

export default function AdminProjectsPage() {
  const { user } = useAdminAuth();
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [editing, setEditing] = useState<ProjectItem | null>(null);

  const load = () => getProjects(false).then(setItems);
  useEffect(() => {
    load();
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    const item = { ...editing, slug: editing.slug || slugify(editing.title) };
    await saveProject(item);
    await logAdminActivity("Saved project", "Projects", item.title, user?.email || "admin");
    setEditing(null);
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    await deleteProject(id);
    await logAdminActivity("Deleted project", "Projects", id, user?.email || "admin");
    load();
  };

  const inputClass =
    "w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-sm outline-none focus:border-[#4169FF]";

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Projects Manager</h1>
            <p className="text-sm opacity-70">Manage portfolio projects, galleries, and featured status.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: `proj-${Date.now()}`,
                slug: "",
                title: "",
                category: "Websites",
                description: "",
                fullDescription: "",
                coverImage: "",
                gallery: [],
                technologies: ["Next.js", "TypeScript"],
                projectUrl: "",
                projectType: "Client Project",
                clientName: "",
                completionDate: new Date().getFullYear().toString(),
                featured: true,
                published: true,
                order: items.length,
                highlights: [],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> New Project
          </button>
        </div>

        {editing && (
          <div className="rounded-xl border border-[#4169FF]/40 bg-slate-900/60 p-6 space-y-4">
            <h2 className="font-bold">Edit Project</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                className={inputClass}
                placeholder="Project Title"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
              <select
                className={inputClass}
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as ProjectCategory })
                }
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                className={inputClass}
                placeholder="Project URL (https://...)"
                value={editing.projectUrl}
                onChange={(e) => setEditing({ ...editing, projectUrl: e.target.value })}
              />
              <div className="sm:col-span-2 rounded-lg border border-slate-200 p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold">
                    Cover Image (Stored as Base64 in Firestore)
                  </span>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Cover Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const { dataUrl } = await fileToCompressedBase64(file, 1200, 0.78);
                        setEditing({ ...editing, coverImage: dataUrl });
                      }}
                    />
                  </label>
                </div>
                {editing.coverImage && (
                  <div className="flex items-center gap-3">
                    <img
                      src={editing.coverImage}
                      alt="Cover preview"
                      className="h-16 w-28 rounded-lg object-cover border border-slate-200"
                    />
                    <button
                      type="button"
                      onClick={() => setEditing({ ...editing, coverImage: "" })}
                      className="text-xs text-rose-600 hover:underline"
                    >
                      Remove Cover
                    </button>
                  </div>
                )}
              </div>
              <input
                className={inputClass}
                placeholder="Client Name (optional)"
                value={editing.clientName || ""}
                onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Completion Date (e.g., 2026)"
                value={editing.completionDate}
                onChange={(e) => setEditing({ ...editing, completionDate: e.target.value })}
              />
            </div>
            <textarea
              rows={2}
              className={inputClass}
              placeholder="Short description"
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            />
            <textarea
              rows={3}
              className={inputClass}
              placeholder="Full case study overview"
              value={editing.fullDescription}
              onChange={(e) => setEditing({ ...editing, fullDescription: e.target.value })}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              <input
                className={inputClass}
                placeholder="Gallery Image URLs (comma separated)"
                value={editing.gallery.join(", ")}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    gallery: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex gap-5 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.published}
                    onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                  />
                  <span>Published</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  />
                  <span>Featured on Homepage</span>
                </label>
              </div>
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
                  <Save className="h-3.5 w-3.5" /> Save Project
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{item.title}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px]">
                    {item.category}
                  </span>
                  {item.featured && <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />}
                  {item.projectUrl && (
                    <a
                      href={item.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-[#2563EB] hover:underline"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="text-xs opacity-65 max-w-xl truncate">{item.description}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={async () => {
                    await saveProject({ ...item, published: !item.published });
                    load();
                  }}
                  className="p-2 rounded border border-slate-800"
                >
                  {item.published ? <Eye className="h-3.5 w-3.5 text-emerald-400" /> : <EyeOff className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await saveProject({
                      ...item,
                      id: `proj-${Date.now()}`,
                      title: `${item.title} (Copy)`,
                      slug: `${item.slug}-copy-${Date.now().toString().slice(-4)}`,
                      published: false,
                    });
                    load();
                  }}
                  className="p-2 rounded border border-slate-800"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="rounded border border-slate-800 px-3 py-1.5 text-xs font-medium"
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
