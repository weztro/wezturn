"use client";

import { useEffect, useState } from "react";
import { Download, Eye, Globe, Monitor, RefreshCw, Search, Smartphone, Users } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSiteVisitors } from "@/lib/firestore/cmsService";
import type { VisitorRecord } from "@/types/cms";
import { downloadCSV, formatDate } from "@/lib/utils";

export default function AdminVisitorsPage() {
  const [visitors, setVisitors] = useState<VisitorRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const data = await getSiteVisitors(250);
      setVisitors(data);
    } catch {
      setVisitors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = visitors.filter((v) => {
    const q = search.toLowerCase();
    return (
      !q ||
      v.path.toLowerCase().includes(q) ||
      v.referrer.toLowerCase().includes(q) ||
      v.device.toLowerCase().includes(q)
    );
  });

  const uniqueSessions = new Set(visitors.map((v) => v.sessionId)).size;
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayVisits = visitors.filter((v) => v.timestamp.startsWith(todayStr)).length;

  const pageCounts = visitors.reduce<Record<string, number>>((acc, v) => {
    acc[v.path] = (acc[v.path] || 0) + 1;
    return acc;
  }, {});
  const topPages = Object.entries(pageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxPageCount = Math.max(1, ...topPages.map((p) => p[1]));

  const desktopCount = visitors.filter((v) => v.device === "Desktop").length;
  const mobileCount = visitors.filter((v) => v.device === "Mobile").length;
  const tabletCount = visitors.filter((v) => v.device === "Tablet").length;

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Site Visitors</h1>
            <p className="text-sm text-slate-500">
              Monitor public page views, unique sessions, top pages, and device types.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={load}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() =>
                downloadCSV(
                  `wezturn-visitors-${todayStr}.csv`,
                  filtered as unknown as Record<string, unknown>[]
                )
              }
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Total Page Views</span>
              <Eye className="h-4 w-4 text-[#2563EB]" />
            </div>
            <p className="text-3xl font-bold">{visitors.length}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Unique Sessions</span>
              <Users className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold">{uniqueSessions}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Today&apos;s Views</span>
              <Globe className="h-4 w-4 text-[#2563EB]" />
            </div>
            <p className="text-3xl font-bold">{todayVisits}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Desktop / Mobile</span>
              <Monitor className="h-4 w-4 text-slate-500" />
            </div>
            <p className="text-xl font-bold pt-1">
              {desktopCount} <span className="text-xs font-normal text-slate-400">Desktop</span> ·{" "}
              {mobileCount + tabletCount}{" "}
              <span className="text-xs font-normal text-slate-400">Mobile</span>
            </p>
          </div>
        </div>

        {/* Top Pages Breakdown */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <h2 className="font-bold text-sm">Top Visited Pages</h2>
          {topPages.length === 0 ? (
            <p className="text-xs text-slate-500">
              No visits recorded yet. Visit public pages to start tracking.
            </p>
          ) : (
            <div className="space-y-3">
              {topPages.map(([path, count]) => (
                <div key={path} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-medium">{path}</span>
                    <span className="font-semibold">{count} views</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#2563EB]"
                      style={{ width: `${Math.round((count / maxPageCount) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Search & Recent Visits Table */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-bold text-sm">Recent Visitor Activity</h2>
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs w-full sm:w-64">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <input
                className="w-full bg-transparent outline-none"
                placeholder="Filter by page, device, referrer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">
              No matching visitor logs found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-slate-500 uppercase">
                  <tr>
                    <th className="py-2.5 pr-4">Page</th>
                    <th className="py-2.5 pr-4">Device</th>
                    <th className="py-2.5 pr-4">Referrer</th>
                    <th className="py-2.5 pr-4">Session</th>
                    <th className="py-2.5">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.slice(0, 50).map((v) => (
                    <tr key={v.id}>
                      <td className="py-2.5 pr-4 font-mono font-medium">{v.path}</td>
                      <td className="py-2.5 pr-4">
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                          {v.device === "Mobile" ? (
                            <Smartphone className="h-3 w-3" />
                          ) : (
                            <Monitor className="h-3 w-3" />
                          )}
                          {v.device}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 text-slate-500 truncate max-w-[200px]">
                        {v.referrer}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-slate-400">
                        {v.sessionId.slice(0, 12)}
                      </td>
                      <td className="py-2.5 text-slate-500 whitespace-nowrap">
                        {formatDate(v.timestamp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
