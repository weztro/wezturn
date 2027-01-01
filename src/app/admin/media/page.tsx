"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Loader2, Search, Trash2, Upload } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { fileToCompressedBase64 } from "@/lib/imageBase64";
import {
  deleteMediaItem,
  getMediaItems,
  logAdminActivity,
  saveMediaItem,
} from "@/lib/firestore/cmsService";
import type { MediaItem } from "@/types/cms";

export default function AdminMediaPage() {
  const { user } = useAdminAuth();
  const [items, setItems] = useState<MediaItem[]>([]);
  const [folder, setFolder] = useState("projects");
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const load = () => getMediaItems().then(setItems).catch(() => setItems([]));
  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const rawFile of Array.from(files)) {
        const { dataUrl, size } = await fileToCompressedBase64(rawFile, 1200, 0.78);
        const id = `med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const mediaItem: MediaItem = {
          id,
          name: rawFile.name,
          url: dataUrl,
          path: `firestore-base64/${folder}/${id}`,
          type: "image",
          size,
          folder,
          createdAt: new Date().toISOString(),
        };
        await saveMediaItem(mediaItem);
        await logAdminActivity(
          "Uploaded Base64 image",
          "Media Library",
          `${rawFile.name} (${folder})`,
          user?.email || "admin"
        );
      }
      load();
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (item: MediaItem) => {
    if (!confirm(`Delete ${item.name}?`)) return;
    await deleteMediaItem(item.id);
    load();
  };

  const filtered = items.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Media Library (Base64 Firestore)</h1>
            <p className="text-sm text-slate-500">
              Upload images — automatically compressed to Base64 and stored directly in Firestore.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
            >
              <option value="projects">Folder: Projects</option>
              <option value="general">Folder: General</option>
              <option value="branding">Folder: Branding</option>
              <option value="team">Folder: Team</option>
            </select>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>{uploading ? "Saving..." : "Upload Images"}</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs max-w-md">
          <Search className="h-3.5 w-3.5 text-slate-400" />
          <input
            className="w-full bg-transparent outline-none"
            placeholder="Search uploaded images..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
            No images uploaded yet. Upload project screenshots to store as Base64 in Firestore.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-xs"
              >
                <div className="aspect-video bg-slate-100 flex items-center justify-center overflow-hidden">
                  <img src={item.url} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-3 space-y-2 text-xs">
                  <p className="font-semibold truncate">{item.name}</p>
                  <p className="text-slate-500">
                    {item.folder} · {(item.size / 1024).toFixed(1)} KB (Base64)
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(item.url);
                        setCopiedId(item.id);
                        setTimeout(() => setCopiedId(null), 2000);
                      }}
                      className="inline-flex items-center gap-1 rounded border border-slate-200 px-2.5 py-1 hover:border-[#2563EB]"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedId === item.id ? "Copied" : "Copy Base64"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
