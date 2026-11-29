"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import { adminService } from "@/services/admin.service";
import { getApiErrorMessage } from "@/services/api";
import { getStoredSession } from "@/services/auth.service";
import type { Complaint } from "@/types/admin.types";

export default function ComplaintsPage() {
  const [items, setItems] = useState<Complaint[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const session = getStoredSession();
    if (!session) return;
    adminService(session.accessToken).getComplaints()
      .then(setItems)
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError) || "Unable to load complaints"))
      .finally(() => setLoading(false));
  }, []);
  const filtered = useMemo(() => items.filter((item) => `${item.subject} ${item.description} ${item.submittedBy || ""}`.toLowerCase().includes(search.toLowerCase())),
    [items, search]);
  return (
    <AdminLayout title="Complaints">
      {error && <div role="alert" className="alert alert-error mb-5">{error}</div>}
      <input className="input input-bordered w-full max-w-md rounded-xl border-slate-300 bg-white" placeholder="Search complaints" value={search} onChange={(event) => setSearch(event.target.value)} />
      {loading ? <LoadingSpinner /> : (
        <section className="mt-5 grid gap-4">
          {filtered.length ? filtered.map((item) => (
            <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap justify-between gap-3"><h2 className="font-extrabold text-slate-950">{item.subject}</h2><time className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</time></div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              {item.submittedBy && <p className="mt-3 text-xs text-slate-400">Submitted by: {item.submittedBy}</p>}
            </article>
          )) : <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">No complaints found.</p>}
        </section>
      )}
    </AdminLayout>
  );
}
