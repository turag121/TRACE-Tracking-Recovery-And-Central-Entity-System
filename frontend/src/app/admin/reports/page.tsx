"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import StatusBadge from "@/components/admin/StatusBadge";
import { adminService } from "@/services/admin.service";
import { getApiErrorMessage } from "@/services/api";
import { getStoredSession } from "@/services/auth.service";
import type { MissingPersonReport, ReportStatus } from "@/types/admin.types";

export default function AdminReportsPage() {
  const [reports, setReports] = useState<MissingPersonReport[]>([]);
  const [status, setStatus] = useState<ReportStatus | "">("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = getStoredSession();
    if (!session) return;
    setLoading(true);
    adminService(session.accessToken).getReports(status || undefined)
      .then(setReports)
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError) || "Unable to load reports."))
      .finally(() => setLoading(false));
  }, [status]);

  const filtered = useMemo(() => reports.filter((report) => {
    const term = search.trim().toLowerCase();
    return !term || [
      report.id, report.personName, report.contactEmail, report.reporter?.name,
      report.reporter?.username, report.caseOfficer?.name,
    ].some((value) => value?.toLowerCase().includes(term));
  }), [reports, search]);

  return (
    <AdminLayout title="Missing Person Reports">
      {error && <div role="alert" className="alert alert-error mb-5">{error}</div>}
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row">
        <input className="input input-bordered w-full rounded-xl border-slate-300 bg-white sm:max-w-md" placeholder="Search reports or people" value={search} onChange={(event) => setSearch(event.target.value)} />
        <select className="select select-bordered rounded-xl border-slate-300 bg-white" value={status} onChange={(event) => setStatus(event.target.value as ReportStatus | "")}>
          <option value="">All statuses</option>
          {["PENDING", "ACTIVE", "FOUND", "CLOSED", "REJECTED"].map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      </section>
      {loading ? <LoadingSpinner label="Loading reports…" /> : (
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {filtered.length ? (
            <div className="overflow-x-auto"><table className="table">
              <thead><tr><th>Missing person</th><th>Reporter</th><th>Case Officer</th><th>Status</th><th>Submitted</th><th /></tr></thead>
              <tbody>{filtered.map((report) => (
                <tr key={report.id}>
                  <td><p className="font-bold text-slate-900">{report.personName}</p><p className="max-w-48 truncate text-xs text-slate-500">{report.id}</p></td>
                  <td>{report.reporter?.name || "Unknown"}<p className="text-xs text-slate-500">{report.reporter?.username}</p></td>
                  <td>{report.caseOfficer?.name || "Not assigned"}</td>
                  <td><StatusBadge status={report.status} /></td>
                  <td className="whitespace-nowrap text-sm text-slate-500">{new Date(report.createdAt).toLocaleDateString()}</td>
                  <td><Link href={`/admin/reports/${report.id}`} className="btn btn-sm rounded-lg">View</Link></td>
                </tr>
              ))}</tbody>
            </table></div>
          ) : <p className="p-8 text-center text-sm text-slate-500">No reports match these filters.</p>}
        </section>
      )}
    </AdminLayout>
  );
}
