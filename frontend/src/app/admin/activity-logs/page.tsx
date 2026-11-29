"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import { adminService } from "@/services/admin.service";
import { getApiErrorMessage } from "@/services/api";
import { getStoredSession } from "@/services/auth.service";
import type { ActivityLog } from "@/types/admin.types";

export default function ActivityLogsPage() {
  const [items, setItems] = useState<ActivityLog[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const session = getStoredSession();
    if (!session) return;
    adminService(session.accessToken).getActivities()
      .then(setItems)
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError) || "Unable to load activity logs"))
      .finally(() => setLoading(false));
  }, []);
  const filtered = useMemo(() => items.filter((item) => `${item.action} ${item.description} ${item.userId || ""}`.toLowerCase().includes(search.toLowerCase())),
    [items, search]);
  return (
    <AdminLayout title="Activity Logs">
      {error && <div role="alert" className="alert alert-error mb-5">{error}</div>}
      <input className="input input-bordered w-full max-w-md rounded-xl border-slate-300 bg-white" placeholder="Search activity" value={search} onChange={(event) => setSearch(event.target.value)} />
      {loading ? <LoadingSpinner /> : (
        <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {filtered.length ? <div className="overflow-x-auto"><table className="table"><thead><tr><th>Action</th><th>Description</th><th>User ID</th><th>Date</th></tr></thead><tbody>{filtered.map((item) => (
            <tr key={item.id}><td className="font-bold">{item.action}</td><td className="min-w-64">{item.description}</td><td className="max-w-48 truncate text-xs text-slate-500">{item.userId || "—"}</td><td className="whitespace-nowrap text-sm text-slate-500">{new Date(item.createdAt).toLocaleString()}</td></tr>
          ))}</tbody></table></div> : <p className="p-8 text-center text-sm text-slate-500">No activity logs found.</p>}
        </section>
      )}
    </AdminLayout>
  );
}
