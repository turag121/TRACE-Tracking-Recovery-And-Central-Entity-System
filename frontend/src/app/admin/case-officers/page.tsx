"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import StatusBadge from "@/components/admin/StatusBadge";
import { adminService } from "@/services/admin.service";
import { getApiErrorMessage } from "@/services/api";
import { getStoredSession } from "@/services/auth.service";
import type { SafeUser } from "@/types/admin.types";

export default function CaseOfficersPage() {
  const [officers, setOfficers] = useState<SafeUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = getStoredSession();
    if (!session) return;
    adminService(session.accessToken).getCaseOfficers()
      .then(setOfficers)
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError) || "Unable to load Case Officers."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout title="Case Officers">
      <div className="mb-6 flex justify-end">
        <Link href="/admin/case-officers/create" className="btn btn-primary rounded-xl border-0 bg-teal-700 text-white hover:bg-teal-800">Create Case Officer</Link>
      </div>
      {error && <div role="alert" className="alert alert-error">{error}</div>}
      {loading ? <LoadingSpinner /> : (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {officers.length ? (
            <div className="overflow-x-auto"><table className="table">
              <thead><tr><th>Name</th><th>Username</th><th>Email</th><th>Status</th></tr></thead>
              <tbody>{officers.map((officer) => (
                <tr key={officer.id}><td className="font-bold">{officer.name}</td><td>{officer.username}</td><td>{officer.email}</td><td><StatusBadge active={officer.isActive} /></td></tr>
              ))}</tbody>
            </table></div>
          ) : <p className="p-8 text-center text-sm text-slate-500">No Case Officers found.</p>}
        </section>
      )}
    </AdminLayout>
  );
}
