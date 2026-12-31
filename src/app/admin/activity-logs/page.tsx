"use client";

import { useEffect, useState } from "react";
import { Activity } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { getActivityLogs } from "@/lib/firestore/cmsService";
import type { ActivityLog } from "@/types/cms";
import { formatDate } from "@/lib/utils";

export default function AdminActivityLogsPage() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);

  useEffect(() => {
    getActivityLogs(100).then(setLogs).catch(() => setLogs([]));
  }, []);

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Activity Logs</h1>
          <p className="text-sm opacity-70">
            Audit trail of administrator sign-ins, content edits, and publishing events.
          </p>
        </div>

        {logs.length === 0 ? (
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-10 text-center text-sm opacity-65">
            No activity logs recorded yet.
          </div>
        ) : (
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 divide-y divide-slate-800/80">
            {logs.map((log) => (
              <div key={log.id} className="p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex items-start gap-3">
                  <Activity className="h-4 w-4 text-[#30D5E8] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold">
                      [{log.module}] {log.action}
                    </p>
                    <p className="opacity-65">{log.details}</p>
                  </div>
                </div>
                <div className="text-right opacity-60">
                  <p>{log.adminEmail}</p>
                  <p>{formatDate(log.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
