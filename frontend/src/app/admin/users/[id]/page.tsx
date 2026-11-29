"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import StatusBadge from "@/components/admin/StatusBadge";
import { adminService } from "@/services/admin.service";
import { getApiErrorMessage } from "@/services/api";
import { getStoredSession } from "@/services/auth.service";
import type { SafeUser } from "@/types/admin.types";

export default function AdminUserDetailPage() {
  const params = useParams<{ id: string }>();
  const [user, setUser] = useState<SafeUser | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = getStoredSession();
    if (!session) return;
    adminService(session.accessToken).getUser(params.id)
      .then(setUser)
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError) || "Unable to load user."));
  }, [params.id]);

  return (
    <AdminLayout title="User Details">
      <Link href="/admin/users" className="text-sm font-bold text-teal-700">← Back to users</Link>
      {error && <div role="alert" className="alert alert-error mt-5">{error}</div>}
      {!user ? (error ? null : <LoadingSpinner />) : (
        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{user.role}</p><h2 className="mt-2 text-2xl font-extrabold text-slate-950">{user.name}</h2></div>
            <div className="flex gap-2"><StatusBadge active={user.isActive} /><StatusBadge status={user.isEmailVerified ? "VERIFIED" : "PENDING"} /></div>
          </div>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            {[
              ["Username", user.username],
              ["Email", user.email],
              ["Phone", user.phone || "Not provided"],
              ["Address", user.address || "Not provided"],
              ["Created", new Date(user.createdAt).toLocaleString()],
              ["User ID", user.id],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-4"><dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{label}</dt><dd className="mt-2 break-all text-sm font-semibold text-slate-800">{value}</dd></div>
            ))}
          </dl>
        </section>
      )}
    </AdminLayout>
  );
}
