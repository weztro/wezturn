"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  Briefcase,
  Check,
  ChevronRight,
  Cpu,
  ExternalLink,
  FileText,
  FolderKanban,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  MessageSquareQuote,
  Moon,
  Palette,
  Rocket,
  Search,
  Settings,
  Share2,
  Sparkles,
  Sun,
  Users,
  X,
  Inbox,
} from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { publishAllDrafts } from "@/lib/firestore/cmsService";
import { useSite } from "@/context/SiteContext";
import { cn } from "@/lib/utils";

const NAV_GROUPS = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
      { label: "Enquiries", href: "/admin/enquiries", icon: Inbox },
      { label: "Activity Logs", href: "/admin/activity-logs", icon: Activity },
    ],
  },
  {
    title: "Website Studio",
    items: [
      { label: "Website Overview", href: "/admin/website", icon: Globe },
      { label: "General & Contact", href: "/admin/website/general", icon: FileText },
      { label: "Branding", href: "/admin/website/branding", icon: Sparkles },
      { label: "Theme Customizer", href: "/admin/website/theme", icon: Palette },
      { label: "Typography", href: "/admin/website/typography", icon: FileText },
      { label: "Animation Center", href: "/admin/website/animations", icon: Sparkles },
      { label: "Header Config", href: "/admin/website/header", icon: Layers },
      { label: "Footer Config", href: "/admin/website/footer", icon: Layers },
      { label: "Section Manager", href: "/admin/sections", icon: Layers },
      { label: "Pages Manager", href: "/admin/pages", icon: FileText },
    ],
  },
  {
    title: "CMS Collections",
    items: [
      { label: "Services", href: "/admin/services", icon: Briefcase },
      { label: "Projects", href: "/admin/projects", icon: FolderKanban },
      { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
      { label: "Team Members", href: "/admin/team", icon: Users },
      { label: "Technologies", href: "/admin/technologies", icon: Cpu },
      { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
      { label: "Media Library", href: "/admin/media", icon: ImageIcon },
    ],
  },
  {
    title: "Growth & System",
    items: [
      { label: "SEO Manager", href: "/admin/seo", icon: Globe },
      { label: "Social Links", href: "/admin/social-links", icon: Share2 },
      { label: "Admin Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, loading, signOut } = useAdminAuth();
  const { refreshSiteData } = useSite();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [adminDark, setAdminDark] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [publishedToast, setPublishedToast] = useState(false);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.replace("/admin/login");
    }
  }, [loading, user, isAdmin, router]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  if (loading || !user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#090D16] text-white">
        <div className="flex items-center gap-3 text-sm">
          <Loader2 className="h-5 w-5 animate-spin text-[#4169FF]" />
          <span>Verifying administrator session...</span>
        </div>
      </div>
    );
  }

  const handlePublish = async () => {
    setPublishing(true);
    try {
      await publishAllDrafts(user.email || "admin");
      await refreshSiteData("published");
      setPublishedToast(true);
      setTimeout(() => setPublishedToast(false), 3000);
    } finally {
      setPublishing(false);
    }
  };

  const breadcrumbs = pathname
    .split("/")
    .filter(Boolean)
    .map((segment) => segment.replace(/-/g, " "));

  return (
    <div
      className={cn(
        "min-h-screen flex transition-colors",
        adminDark
          ? "bg-[#070A12] text-slate-100"
          : "bg-slate-50 text-slate-900"
      )}
    >
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 flex flex-col border-r transition-transform duration-200 lg:static lg:translate-x-0",
          adminDark
            ? "bg-[#0C111E] border-slate-800/80"
            : "bg-white border-slate-200",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between h-16 px-5 border-b",
            adminDark ? "border-slate-800/80" : "border-slate-200"
          )}
        >
          <Link href="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#4169FF] to-[#7957FF] text-white font-bold text-sm">
              W
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight block">WEZTURN</span>
              <span className="text-[10px] uppercase tracking-widest opacity-60 block">
                CMS Admin
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg opacity-70 hover:opacity-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sidebar Search */}
        <div className="p-3">
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs",
              adminDark
                ? "bg-slate-900/70 border-slate-800 text-slate-300"
                : "bg-slate-100 border-slate-200 text-slate-700"
            )}
          >
            <Search className="h-3.5 w-3.5 opacity-60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter modules..."
              className="w-full bg-transparent outline-none"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-6 space-y-6">
          {NAV_GROUPS.map((group) => {
            const visibleItems = group.items.filter((i) =>
              i.label.toLowerCase().includes(searchQuery.toLowerCase())
            );
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.title} className="space-y-1">
                <p className="px-3 text-[10px] font-semibold uppercase tracking-wider opacity-50 mb-2">
                  {group.title}
                </p>
                {visibleItems.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition-colors",
                        active
                          ? "bg-[#4169FF] text-white shadow-sm"
                          : adminDark
                            ? "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div
          className={cn(
            "p-4 border-t flex items-center justify-between gap-2",
            adminDark ? "border-slate-800/80" : "border-slate-200"
          )}
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">{user.email}</p>
            <p className="text-[10px] opacity-60">Administrator</p>
          </div>
          <button
            type="button"
            onClick={signOut}
            title="Sign Out"
            className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={cn(
            "sticky top-0 z-30 h-16 border-b px-4 sm:px-6 flex items-center justify-between gap-4 backdrop-blur-xl",
            adminDark
              ? "bg-[#070A12]/85 border-slate-800/80"
              : "bg-white/85 border-slate-200"
          )}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-700/40"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-xs capitalize opacity-75 truncate">
              {breadcrumbs.map((crumb, i) => (
                <React.Fragment key={`${crumb}-${i}`}>
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-50" />}
                  <span className={i === breadcrumbs.length - 1 ? "font-semibold opacity-100" : ""}>
                    {crumb}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/?preview=true"
              target="_blank"
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                adminDark
                  ? "border-slate-700 hover:bg-slate-800"
                  : "border-slate-300 hover:bg-slate-100"
              )}
            >
              <span>Preview Draft</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handlePublish}
              disabled={publishing}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#4169FF] to-[#7957FF] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:opacity-95 disabled:opacity-60"
            >
              {publishing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : publishedToast ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Rocket className="h-3.5 w-3.5" />
              )}
              <span>{publishedToast ? "Published!" : "Publish Changes"}</span>
            </button>

            <Link
              href="/admin/enquiries"
              aria-label="Enquiries"
              className={cn(
                "p-2 rounded-lg border transition-colors",
                adminDark ? "border-slate-800 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-100"
              )}
            >
              <Bell className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setAdminDark((d) => !d)}
              aria-label="Toggle admin theme"
              className={cn(
                "p-2 rounded-lg border transition-colors",
                adminDark ? "border-slate-800 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-100"
              )}
            >
              {adminDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
