"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import StatusBadge from "@/components/admin/StatusBadge";
import { adminService } from "@/services/admin.service";
import { getStoredSession } from "@/services/auth.service";
import { getApiErrorMessage } from "@/services/api";
import type { SafeUser, UserRole } from "@/types/admin.types";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<SafeUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<UserRole | "">("");
  const [activeFilter, setActiveFilter] = useState<"ALL" | "ACTIVE" | "INACTIVE">("ALL");
  const [target, setTarget] = useState<SafeUser | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SafeUser | null>(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    const session = getStoredSession();
    if (!session) return;
    setLoading(true);
    setError("");
    try {
      setUsers(await adminService(session.accessToken).getUsers(role || undefined));
    } catch (requestError: unknown) {
      setError(getApiErrorMessage(requestError) || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, [role]);

  const filtered = useMemo(() => users.filter((user) => {
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || [user.name, user.username, user.email].some((value) => value?.toLowerCase().includes(term));
    const matchesActive = activeFilter === "ALL" || (activeFilter === "ACTIVE" ? user.isActive : !user.isActive);
    return matchesSearch && matchesActive;
  }), [users, search, activeFilter]);

  async function updateStatus() {
    if (!target) return;
    const session = getStoredSession();
    if (!session) return;
    setBusy(true);
    try {
      await adminService(session.accessToken).updateUserStatus(target.id, !target.isActive);
      setTarget(null);
      await load();
    } catch (requestError: unknown) {
      setError(getApiErrorMessage(requestError) || "Unable to update account status.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteUser() {
    if (!deleteTarget) return;
    const session = getStoredSession();
    if (!session) return;
    setBusy(true);
    try {
      await adminService(session.accessToken).deleteUser(deleteTarget.id);
      setDeleteTarget(null);
      await load();
    } catch (requestError: unknown) {
      setError(getApiErrorMessage(requestError) || "Unable to delete this user.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AdminLayout title="User Management">
      {error && <div role="alert" className="alert alert-error mb-5">{error}</div>}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row">
          <input className="input input-bordered w-full rounded-xl border-slate-300 bg-white lg:max-w-md" placeholder="Search name, username, or email" value={search} onChange={(event) => setSearch(event.target.value)} />
          <select className="select select-bordered rounded-xl border-slate-300 bg-white" value={role} onChange={(event) => setRole(event.target.value as UserRole | "")}>
            <option value="">All roles</option>
            <option value="ADMIN">Admin</option>
            <option value="MPR">MPR</option>
            <option value="VOLUNTEER">Volunteer</option>
            <option value="CASE_OFFICER">Case Officer</option>
          </select>
          <select className="select select-bordered rounded-xl border-slate-300 bg-white" value={activeFilter} onChange={(event) => setActiveFilter(event.target.value as "ALL" | "ACTIVE" | "INACTIVE")}>
            <option value="ALL">All account statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
      </section>

      {loading ? <LoadingSpinner label="Loading users…" /> : (
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {filtered.length ? (
            <div className="overflow-x-auto">
              <table className="table">
                <thead><tr><th>User</th><th>Role</th><th>Email verification</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {filtered.map((user) => (
                    <tr key={user.id}>
                      <td><p className="font-bold text-slate-900">{user.name}</p><p className="text-xs text-slate-500">{user.username} · {user.email}</p></td>
                      <td><span className="badge badge-outline rounded-md">{user.role}</span></td>
                      <td><StatusBadge active={user.isEmailVerified} /></td>
                      <td><StatusBadge active={user.isActive} /></td>
                      <td>
                        <div className="flex gap-2">
                          <Link href={`/admin/users/${user.id}`} className="btn btn-sm rounded-lg">View</Link>
                          <button type="button" className="btn btn-sm rounded-lg" onClick={() => setTarget(user)}>{user.isActive ? "Deactivate" : "Activate"}</button>
                          <button type="button" className="btn btn-sm rounded-lg text-red-600" onClick={() => setDeleteTarget(user)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="p-8 text-center text-sm text-slate-500">No users match these filters.</p>}
        </section>
      )}

      <ConfirmDialog open={Boolean(target)} title={target?.isActive ? "Deactivate account?" : "Activate account?"} message={`Change ${target?.username || "this user"} to ${target?.isActive ? "inactive" : "active"}?`} confirmLabel={target?.isActive ? "Deactivate" : "Activate"} onCancel={() => setTarget(null)} onConfirm={updateStatus} loading={busy} />
      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete user?" message={`Delete ${deleteTarget?.username || "this user"}? The backend will reject deletion if the account has related reports.`} confirmLabel="Delete" destructive onCancel={() => setDeleteTarget(null)} onConfirm={deleteUser} loading={busy} />
    </AdminLayout>
  );
}
