"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  History,
  Layers,
  Loader2,
  Palette,
  RotateCcw,
  Sparkles,
  Type,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  getPublishHistory,
  revertToSnapshot,
} from "@/lib/firestore/cmsService";
import { useSite } from "@/context/SiteContext";
import type { CmsSnapshot } from "@/types/cms";
import { formatDate } from "@/lib/utils";

const MODULES = [
  {
    title: "General & Homepage Copy",
    desc: "Hero, Trust stats, Why Choose, Process steps, Final CTA & Contact info.",
    href: "/admin/website/general",
    icon: FileText,
  },
  {
    title: "Branding & Identity",
    desc: "Company name, tagline, logo, and favicon configuration.",
    href: "/admin/website/branding",
    icon: Sparkles,
  },
  {
    title: "Theme Customizer",
    desc: "Colors, gradients, cards, buttons, shadows, and live preview.",
    href: "/admin/website/theme",
    icon: Palette,
  },
  {
    title: "Typography & Spacing",
    desc: "Font families, base size, and global spacing scale.",
    href: "/admin/website/typography",
    icon: Type,
  },
  {
    title: "Animation Control Center",
    desc: "Global motion toggles, cursor, parallax, easing, and live preview.",
    href: "/admin/website/animations",
    icon: Sparkles,
  },
  {
    title: "Header & Navigation",
    desc: "Menu links, CTA button, and theme switcher visibility.",
    href: "/admin/website/header",
    icon: Layers,
  },
  {
    title: "Footer Configuration",
    desc: "Footer description, copyright text, and column visibility.",
    href: "/admin/website/footer",
    icon: Layers,
  },
  {
    title: "Section Manager",
    desc: "Drag-and-drop section ordering, visibility, and per-section motion.",
    href: "/admin/sections",
    icon: Layers,
  },
];

export default function AdminWebsiteHubPage() {
  const { user } = useAdminAuth();
  const { refreshSiteData } = useSite();
  const [history, setHistory] = useState<(CmsSnapshot & { id: string })[]>([]);
  const [revertingId, setRevertingId] = useState<string | null>(null);

  const loadHistory = async () => {
    const h = await getPublishHistory().catch(() => []);
    setHistory(h);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleRevert = async (snap: CmsSnapshot & { id: string }) => {
    if (!confirm("Revert the live website to this published snapshot?")) return;
    setRevertingId(snap.id);
    try {
      await revertToSnapshot(snap, user?.email || "admin");
      await refreshSiteData("published");
      await loadHistory();
    } finally {
      setRevertingId(null);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Website Studio</h1>
          <p className="text-sm opacity-70">
            Configure every visual and content aspect of WEZTURN. Save drafts
            and publish when ready.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 hover:border-[#4169FF] transition-all space-y-3"
              >
                <Icon className="h-5 w-5 text-[#30D5E8]" />
                <h2 className="font-bold text-sm">{mod.title}</h2>
                <p className="text-xs opacity-65 leading-relaxed">{mod.desc}</p>
              </Link>
            );
          })}
        </div>

        {/* Publish History & Rollback */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-[#4169FF]" />
            <h2 className="font-bold">Publish History & Rollback</h2>
          </div>
          {history.length === 0 ? (
            <p className="text-xs opacity-65">
              No published snapshots recorded yet. Click “Publish Changes” in
              the top bar to create a versioned snapshot.
            </p>
          ) : (
            <div className="space-y-2.5">
              {history.map((snap) => (
                <div
                  key={snap.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-slate-800 p-3 text-xs"
                >
                  <div>
                    <p className="font-semibold">
                      Published {formatDate(snap.publishedAt)}
                    </p>
                    <p className="opacity-60">
                      Theme: {snap.theme?.mode} · {snap.sections?.length ?? 0} sections
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRevert(snap)}
                    disabled={revertingId === snap.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 hover:border-[#4169FF]"
                  >
                    {revertingId === snap.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <RotateCcw className="h-3.5 w-3.5" />
                    )}
                    <span>Revert</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
