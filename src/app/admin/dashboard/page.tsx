"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Briefcase,
  Database,
  FolderKanban,
  Inbox,
  Loader2,
  MessageSquareQuote,
  Palette,
  Plus,
  Sparkles,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  getActivityLogs,
  getEnquiries,
  getProjects,
  getServices,
  getTestimonials,
  seedInitialFirestoreData,
} from "@/lib/firestore/cmsService";
import { useSite } from "@/context/SiteContext";
import type {
  ActivityLog,
  EnquiryItem,
  ProjectItem,
  ServiceItem,
  TestimonialItem,
} from "@/types/cms";
import { formatDate } from "@/lib/utils";

export default function AdminDashboardPage() {
  const { user } = useAdminAuth();
  const { settings, refreshSiteData } = useSite();
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [enq, proj, srv, test, act] = await Promise.all([
        getEnquiries().catch(() => []),
        getProjects(false),
        getServices(false),
        getTestimonials(false),
        getActivityLogs(8).catch(() => []),
      ]);
      setEnquiries(enq);
      setProjects(proj);
      setServices(srv);
      setTestimonials(test);
      setLogs(act);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await seedInitialFirestoreData(user?.email || "admin");
      await refreshSiteData("published");
      await loadDashboard();
    } finally {
      setSeeding(false);
    }
  };

  const newEnquiriesCount = enquiries.filter((e) => e.status === "New").length;
  const publishedProjectsCount = projects.filter((p) => p.published).length;

  const statusDistribution = [
    { label: "New", count: enquiries.filter((e) => e.status === "New").length, color: "#4169FF" },
    { label: "Discussion", count: enquiries.filter((e) => e.status === "Discussion" || e.status === "Contacted").length, color: "#30D5E8" },
    { label: "Proposal", count: enquiries.filter((e) => e.status === "Proposal Sent").length, color: "#7957FF" },
    { label: "Active / Won", count: enquiries.filter((e) => e.status === "In Progress" || e.status === "Completed").length, color: "#10B981" },
  ];
  const maxStatus = Math.max(1, ...statusDistribution.map((s) => s.count));

  return (
    <AdminShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Dashboard Overview
            </h1>
            <p className="text-sm opacity-70">
              Manage WEZTURN content, theme, animations, and client enquiries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSeed}
              disabled={seeding}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/60 px-3.5 py-2 text-xs font-medium hover:border-[#4169FF]"
            >
              {seeding ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Database className="h-3.5 w-3.5 text-[#30D5E8]" />
              )}
              <span>Initialize / Sync Default Data</span>
            </button>
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4169FF] px-3.5 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Project</span>
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium opacity-70">Total Enquiries</span>
              <Inbox className="h-4 w-4 text-[#4169FF]" />
            </div>
            <div className="text-3xl font-bold">{enquiries.length}</div>
            <p className="text-xs text-[#30D5E8]">
              {newEnquiriesCount} new awaiting review
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium opacity-70">Projects</span>
              <FolderKanban className="h-4 w-4 text-[#7957FF]" />
            </div>
            <div className="text-3xl font-bold">{projects.length}</div>
            <p className="text-xs opacity-70">
              {publishedProjectsCount} published live
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium opacity-70">Services</span>
              <Briefcase className="h-4 w-4 text-[#30D5E8]" />
            </div>
            <div className="text-3xl font-bold">{services.length}</div>
            <p className="text-xs opacity-70">
              {services.filter((s) => s.published).length} active offerings
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium opacity-70">Testimonials</span>
              <MessageSquareQuote className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-bold">{testimonials.length}</div>
            <p className="text-xs opacity-70">
              Site status:{" "}
              <span className={settings.maintenanceMode ? "text-amber-400" : "text-emerald-400"}>
                {settings.maintenanceMode ? "Maintenance" : "Live"}
              </span>
            </p>
          </div>
        </div>

        {/* Charts & Quick Actions */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-bold">Enquiry Pipeline Breakdown</h2>
              <Link href="/admin/enquiries" className="text-xs text-[#30D5E8] hover:underline">
                Manage Enquiries
              </Link>
            </div>
            <div className="space-y-4">
              {statusDistribution.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span>{item.label}</span>
                    <span className="font-mono font-semibold">{item.count}</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.round((item.count / maxStatus) * 100)}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
            <h2 className="font-bold">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/admin/website/theme"
                className="rounded-xl border border-slate-800 p-4 hover:border-[#4169FF] transition-colors space-y-2"
              >
                <Palette className="h-5 w-5 text-[#4169FF]" />
                <p className="text-xs font-semibold">Theme Editor</p>
              </Link>
              <Link
                href="/admin/website/animations"
                className="rounded-xl border border-slate-800 p-4 hover:border-[#7957FF] transition-colors space-y-2"
              >
                <Sparkles className="h-5 w-5 text-[#7957FF]" />
                <p className="text-xs font-semibold">Animation Center</p>
              </Link>
              <Link
                href="/admin/sections"
                className="rounded-xl border border-slate-800 p-4 hover:border-[#30D5E8] transition-colors space-y-2"
              >
                <Briefcase className="h-5 w-5 text-[#30D5E8]" />
                <p className="text-xs font-semibold">Section Manager</p>
              </Link>
              <Link
                href="/admin/media"
                className="rounded-xl border border-slate-800 p-4 hover:border-emerald-400 transition-colors space-y-2"
              >
                <FolderKanban className="h-5 w-5 text-emerald-400" />
                <p className="text-xs font-semibold">Media Library</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Enquiries & Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
            <h2 className="font-bold">Recent Enquiries</h2>
            {loading ? (
              <p className="text-xs opacity-60">Loading enquiries...</p>
            ) : enquiries.length === 0 ? (
              <p className="text-xs opacity-60">
                No enquiries submitted yet. Submissions from /contact will appear here.
              </p>
            ) : (
              <div className="space-y-3">
                {enquiries.slice(0, 5).map((enq) => (
                  <div
                    key={enq.id}
                    className="flex items-center justify-between gap-4 rounded-lg border border-slate-800/80 p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{enq.fullName}</p>
                      <p className="opacity-65 truncate">
                        {enq.serviceRequired} · {enq.budgetRange}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block rounded-full bg-[#4169FF]/20 text-[#30D5E8] px-2.5 py-0.5 text-[10px] font-semibold">
                        {enq.status}
                      </span>
                      <p className="text-[10px] opacity-50 mt-1">
                        {formatDate(enq.createdAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold">Recent Activity</h2>
              <Link href="/admin/activity-logs" className="text-xs text-[#30D5E8] hover:underline">
                View All
              </Link>
            </div>
            {logs.length === 0 ? (
              <p className="text-xs opacity-60">No activity logs recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-start gap-2.5 text-xs">
                    <Activity className="h-3.5 w-3.5 mt-0.5 text-[#30D5E8] shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium">{log.action}</p>
                      <p className="opacity-60 truncate">{log.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
