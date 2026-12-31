"use client";

import { useEffect, useState } from "react";
import { Download, Search, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  deleteEnquiry,
  getEnquiries,
  logAdminActivity,
  updateEnquiry,
} from "@/lib/firestore/cmsService";
import type { EnquiryItem, EnquiryStatus } from "@/types/cms";
import { downloadCSV, formatDate } from "@/lib/utils";

const STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Discussion",
  "Proposal Sent",
  "In Progress",
  "Completed",
  "Rejected",
];

export default function AdminEnquiriesPage() {
  const { user } = useAdminAuth();
  const [items, setItems] = useState<EnquiryItem[]>([]);
  const [selected, setSelected] = useState<EnquiryItem | null>(null);
  const [filterStatus, setFilterStatus] = useState<"All" | EnquiryStatus>("All");
  const [search, setSearch] = useState("");
  const [notesDraft, setNotesDraft] = useState("");

  const load = () => getEnquiries().then(setItems).catch(() => setItems([]));

  useEffect(() => {
    load();
  }, []);

  const filtered = items.filter((item) => {
    const matchesStatus = filterStatus === "All" || item.status === filterStatus;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      item.fullName.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.serviceRequired.toLowerCase().includes(q) ||
      item.businessName.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    await updateEnquiry(id, { status });
    await logAdminActivity(
      "Updated enquiry status",
      "Enquiries",
      `${id} -> ${status}`,
      user?.email || "admin"
    );
    if (selected?.id === id) setSelected({ ...selected, status });
    load();
  };

  const handleSaveNotes = async () => {
    if (!selected) return;
    await updateEnquiry(selected.id, { internalNotes: notesDraft });
    setSelected({ ...selected, internalNotes: notesDraft });
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this enquiry?")) return;
    await deleteEnquiry(id);
    await logAdminActivity("Deleted enquiry", "Enquiries", id, user?.email || "admin");
    if (selected?.id === id) setSelected(null);
    load();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Project Enquiries</h1>
            <p className="text-sm opacity-70">
              Review client submissions, update pipeline status, add notes, and export CSV.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadCSV(
                `wezturn-enquiries-${new Date().toISOString().slice(0, 10)}.csv`,
                filtered as unknown as Record<string, unknown>[]
              )
            }
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold hover:border-[#4169FF] disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs flex-1 min-w-[220px]">
            <Search className="h-3.5 w-3.5 opacity-60" />
            <input
              className="w-full bg-transparent outline-none"
              placeholder="Search name, email, business, service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as "All" | EnquiryStatus)}
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* List */}
          <div className="lg:col-span-7 space-y-3">
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-10 text-center text-sm opacity-65">
                No enquiries match your filter.
              </div>
            ) : (
              filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelected(item);
                    setNotesDraft(item.internalNotes || "");
                  }}
                  className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                    selected?.id === item.id
                      ? "border-[#4169FF] bg-[#4169FF]/10"
                      : "border-slate-800/80 bg-slate-900/40 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-sm">{item.fullName}</p>
                      <p className="text-xs opacity-65">
                        {item.email} · {item.serviceRequired}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="rounded-full bg-[#4169FF]/20 text-[#30D5E8] px-2.5 py-0.5 text-[10px] font-semibold">
                        {item.status}
                      </span>
                      <p className="text-[10px] opacity-50 mt-1">
                        {formatDate(item.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-5">
            {selected ? (
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-5 sticky top-24">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold">{selected.fullName}</h2>
                    <p className="text-xs opacity-65">
                      {selected.businessName || "Individual"} · {selected.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(selected.id)}
                    className="p-2 rounded border border-slate-800 text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="opacity-60 block">Phone</span>
                    <span className="font-medium">{selected.phone}</span>
                  </div>
                  <div>
                    <span className="opacity-60 block">Preferred Contact</span>
                    <span className="font-medium">{selected.preferredContactMethod}</span>
                  </div>
                  <div>
                    <span className="opacity-60 block">Service</span>
                    <span className="font-medium">{selected.serviceRequired}</span>
                  </div>
                  <div>
                    <span className="opacity-60 block">Budget</span>
                    <span className="font-medium">{selected.budgetRange}</span>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <span className="opacity-60 block">Project Description</span>
                  <p className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 leading-relaxed">
                    {selected.projectDescription}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="opacity-60 block">Pipeline Status</label>
                  <select
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2"
                    value={selected.status}
                    onChange={(e) =>
                      handleStatusChange(selected.id, e.target.value as EnquiryStatus)
                    }
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2 text-xs">
                  <label className="opacity-60 block">Internal Notes</label>
                  <textarea
                    rows={3}
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2"
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Add internal team notes..."
                  />
                  <button
                    type="button"
                    onClick={handleSaveNotes}
                    className="rounded-lg bg-[#4169FF] px-4 py-2 font-semibold text-white"
                  >
                    Save Notes
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-10 text-center text-xs opacity-60">
                Select an enquiry to view details and update status.
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
