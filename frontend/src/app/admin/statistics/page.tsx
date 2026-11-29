"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import DashboardCard from "@/components/admin/DashboardCard";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import { adminService } from "@/services/admin.service";
import { getApiErrorMessage } from "@/services/api";
import { getStoredSession } from "@/services/auth.service";
import type { AdminStatistics } from "@/types/admin.types";

export default function StatisticsPage() {
  const [stats, setStats] = useState<AdminStatistics | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const session = getStoredSession();
    if (!session) return;
    adminService(session.accessToken).getStatistics()
      .then(setStats)
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError) || "Unable to load statistics"));
  }, []);
  const values = stats ? [stats.users, stats.reports, stats.complaints, stats.suspiciousReports] : [];
  const max = Math.max(...values, 1);
  return (
    <AdminLayout title="Statistics">
      {error && <div role="alert" className="alert alert-error mb-5">{error}</div>}
      {!stats ? (error ? null : <LoadingSpinner />) : (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <DashboardCard title="Users" value={stats.users} description="Platform accounts" accent="blue" />
            <DashboardCard title="Reports" value={stats.reports} description="Missing person reports" accent="teal" />
            <DashboardCard title="Complaints" value={stats.complaints} description="Submitted complaints" accent="amber" />
            <DashboardCard title="Suspicious Reports" value={stats.suspiciousReports} description="Potentially suspicious reports" accent="red" />
          </section>
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-extrabold text-slate-950">Platform overview</h2>
            <div className="mt-6 space-y-5">
              {[
                ["Users", stats.users, "bg-sky-500"],
                ["Reports", stats.reports, "bg-teal-500"],
                ["Complaints", stats.complaints, "bg-amber-500"],
                ["Suspicious reports", stats.suspiciousReports, "bg-red-500"],
              ].map(([label, value, color]) => (
                <div key={String(label)}><div className="mb-2 flex justify-between text-sm"><span className="font-bold text-slate-700">{label}</span><span className="text-slate-500">{value}</span></div><div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${color}`} style={{ width: `${(Number(value) / max) * 100}%` }} /></div></div>
              ))}
            </div>
          </section>
        </>
      )}
    </AdminLayout>
  );
}
