"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import DashboardCard from "@/components/admin/DashboardCard";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import { getApiErrorMessage } from "@/services/api";
import { adminService } from "@/services/admin.service";
import { getStoredSession } from "@/services/auth.service";
import type { AdminDashboard } from "@/types/admin.types";

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboard | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = getStoredSession();
    if (!session) return;
    adminService(session.accessToken).getDashboard()
      .then(setData)
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError) || "Unable to load dashboard statistics."));
  }, []);

  return (
    <AdminLayout title="Dashboard">
      {error && <div role="alert" className="alert alert-error mb-6">{error}</div>}
      {!data ? (
        error ? null : <LoadingSpinner label="Loading dashboard…" />
      ) : (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <DashboardCard title="Total Users" value={data.totalUsers} description="Registered accounts across TRACE" accent="blue" />
            <DashboardCard title="Missing Person Reports" value={data.totalReports} description="All submitted reports" accent="teal" />
            <DashboardCard title="Active Cases" value={data.activeCases} description="Currently active investigations" accent="blue" />
            <DashboardCard title="Closed Cases" value={data.closedCases} description="Completed investigations" accent="teal" />
            <DashboardCard title="Volunteers" value={data.volunteers} description="Registered community volunteers" accent="amber" />
            <DashboardCard title="Case Officers" value={data.caseOfficers} description="Authorized investigation officers" accent="red" />
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-6 py-5">
                <h2 className="text-base font-extrabold text-slate-950">Recent activity</h2>
              </div>
              {data.recentActivities.length ? (
                <div className="overflow-x-auto">
                  <table className="table">
                    <thead><tr><th>Action</th><th>Description</th><th>Date</th></tr></thead>
                    <tbody>
                      {data.recentActivities.map((activity) => (
                        <tr key={activity.id}>
                          <td className="font-bold text-slate-800">{activity.action}</td>
                          <td className="min-w-64 text-slate-600">{activity.description}</td>
                          <td className="whitespace-nowrap text-slate-500">{new Date(activity.createdAt).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="p-6 text-sm text-slate-500">No recent activity.</p>
              )}
            </article>

            <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-extrabold text-slate-950">Quick navigation</h2>
              <div className="mt-5 space-y-2">
                {[
                  ["/admin/users", "Manage users"],
                  ["/admin/reports", "Review reports"],
                  ["/admin/case-officers/create", "Create Case Officer"],
                  ["/admin/complaints", "View complaints"],
                  ["/admin/statistics", "View statistics"],
                ].map(([href, label]) => (
                  <Link key={href} href={href} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800">
                    {label}<span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </aside>
          </section>
        </>
      )}
    </AdminLayout>
  );
}
