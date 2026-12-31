"use client";

import { useEffect, useState } from "react";
import { deleteObject, getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { Check, Copy, Loader2, Search, Trash2, Upload } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { storage } from "@/lib/firebase/config";
import {
  deleteMediaItem,
  getMediaItems,
  logAdminActivity,
  saveMediaItem,
} from "@/lib/firestore/cmsService";
import type { MediaItem } from "@/types/cms";

async function optimizeImageFile(file: File): Promise<Blob | File> {
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
    return file;
  }
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const maxDim = 1920;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          resolve(blob || file);
        },
        "image/webp",
        0.85
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

export default function AdminMediaPage() {
  const { user } = useAdminAuth();
  const [items, setItems] = useState<MediaItem[]>([]);
  const [folder, setFolder] = useState("general");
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
        const isVideo = rawFile.type.startsWith("video/");
        const payload = isVideo ? rawFile : await optimizeImageFile(rawFile);
        const safeName = `${Date.now()}-${rawFile.name.replace(/\s+/g, "-")}`;
        const storagePath = `wezturn/${folder}/${safeName}`;
        const storageRef = ref(storage, storagePath);
        await uploadBytes(storageRef, payload);
        const url = await getDownloadURL(storageRef);

        const mediaItem: MediaItem = {
          id: `med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: rawFile.name,
          url,
          path: storagePath,
          type: isVideo ? "video" : rawFile.type.startsWith("image/") ? "image" : "other",
          size: payload.size,
          folder,
          createdAt: new Date().toISOString(),
        };
        await saveMediaItem(mediaItem);
        await logAdminActivity(
          "Uploaded media",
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
    try {
      await deleteObject(ref(storage, item.path));
    } catch {
      // Proceed to remove metadata even if file already removed
    }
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
            <h1 className="text-2xl font-bold">Media Library</h1>
            <p className="text-sm opacity-70">
              Upload, optimize, organize, and copy URLs from Firebase Storage.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs"
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
            >
              <option value="general">Folder: General</option>
              <option value="projects">Folder: Projects</option>
              <option value="branding">Folder: Branding</option>
              <option value="team">Folder: Team</option>
            </select>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-semibold text-white">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>{uploading ? "Uploading..." : "Upload Media"}</span>
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={handleUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs max-w-md">
          <Search className="h-3.5 w-3.5 opacity-60" />
          <input
            className="w-full bg-transparent outline-none"
            placeholder="Search uploaded files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-12 text-center text-sm opacity-65">
            No media files uploaded yet. Upload images or videos to reuse across your website.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-800/80 bg-slate-900/40 overflow-hidden flex flex-col"
              >
                <div className="aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                  {item.type === "video" ? (
                    <video src={item.url} controls className="h-full w-full object-cover" />
                  ) : (
                    <img src={item.url} alt={item.name} className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="p-3 space-y-2 text-xs">
                  <p className="font-semibold truncate">{item.name}</p>
                  <p className="opacity-55">
                    {item.folder} · {(item.size / 1024).toFixed(1)} KB
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(item.url);
                        setCopiedId(item.id);
                        setTimeout(() => setCopiedId(null), 2000);
                      }}
                      className="inline-flex items-center gap-1 rounded border border-slate-700 px-2.5 py-1 hover:border-[#4169FF]"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedId === item.id ? "Copied" : "Copy URL"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded text-rose-400 hover:bg-rose-500/10"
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
