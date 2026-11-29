"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import StatusBadge from "@/components/admin/StatusBadge";
import { adminService } from "@/services/admin.service";
import { getApiErrorMessage } from "@/services/api";
import { getStoredSession } from "@/services/auth.service";
import type { MissingPersonReport, ReportStatus } from "@/types/admin.types";

export default function AdminReportDetailPage() {
  const params = useParams<{ id: string }>();
  const [report, setReport] = useState<MissingPersonReport | null>(null);
  const [status, setStatus] = useState<ReportStatus | "">("");
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function load() {
    const session = getStoredSession();
    if (!session) return;
    adminService(session.accessToken).getReport(params.id)
      .then((value) => { setReport(value); setStatus(value.status); })
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError) || "Unable to load report."));
  }
  useEffect(load, [params.id]);

  async function updateStatus() {
    if (!status || status === report?.status) return;
    const session = getStoredSession();
    if (!session) return;
    setBusy(true);
    setError("");
    try {
      const updated = await adminService(session.accessToken).updateReportStatus(params.id, status);
      setReport(updated);
      setStatus(updated.status);
      setMessage(`Report status changed to ${updated.status}.`);
      setConfirm(false);
    } catch (requestError: unknown) {
      setError(getApiErrorMessage(requestError) || "Unable to update report status.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AdminLayout title="Report Details">
      <Link href="/admin/reports" className="text-sm font-bold text-teal-700">← Back to reports</Link>
      {error && <div role="alert" className="alert alert-error mt-5">{error}</div>}
      {message && <div role="status" className="alert alert-success mt-5">{message}</div>}
      {!report ? (error ? null : <LoadingSpinner />) : (
        <section className="mt-5 grid gap-6 xl:grid-cols-[1fr_340px]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold text-slate-400">{report.id}</p><h2 className="mt-2 text-2xl font-extrabold text-slate-950">{report.personName}</h2></div><StatusBadge status={report.status} /></div>
            <dl className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                ["Age", report.age ?? "Not provided"], ["Gender", report.gender || "Not provided"],
                ["Last seen location", report.lastSeenLocation || "Not provided"], ["Last seen date", report.lastSeenDate || "Not provided"],
                ["Contact phone", report.contactPhone || "Not provided"], ["Contact email", report.contactEmail || "Not provided"],
                ["Physical description", report.physicalDescription || "Not provided"], ["Additional information", report.additionalInformation || "Not provided"],
              ].map(([label, value]) => <div key={label} className="rounded-xl bg-slate-50 p-4"><dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{label}</dt><dd className="mt-2 text-sm leading-6 text-slate-800">{value}</dd></div>)}
            </dl>
          </article>
          <aside className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="font-extrabold text-slate-950">Reporter</h3><p className="mt-3 text-sm font-bold">{report.reporter?.name || "Unknown"}</p><p className="mt-1 text-sm text-slate-500">{report.reporter?.email}</p></section>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="font-extrabold text-slate-950">Assigned Case Officer</h3><p className="mt-3 text-sm font-bold">{report.caseOfficer?.name || "Not assigned"}</p></section>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-extrabold text-slate-950">Update status</h3>
              {report.status === "REJECTED" ? <p className="mt-3 text-sm text-red-700">Rejected reports cannot be reopened.</p> : (
                <>
                  <select className="select select-bordered mt-4 w-full rounded-xl border-slate-300 bg-white" value={status} onChange={(event) => setStatus(event.target.value as ReportStatus)}>
                    {["PENDING", "ACTIVE", "FOUND", "CLOSED", "REJECTED"].map((value) => <option key={value} value={value}>{value}</option>)}
                  </select>
                  <button type="button" className="btn btn-primary mt-4 w-full rounded-xl border-0 bg-teal-700 text-white hover:bg-teal-800" disabled={!status || status === report.status} onClick={() => setConfirm(true)}>Update status</button>
                </>
              )}
            </section>
          </aside>
        </section>
      )}
      <ConfirmDialog open={confirm} title="Update report status?" message={`Change this report from ${report?.status} to ${status}?`} confirmLabel="Update" onCancel={() => setConfirm(false)} onConfirm={updateStatus} loading={busy} />
    </AdminLayout>
  );
}
