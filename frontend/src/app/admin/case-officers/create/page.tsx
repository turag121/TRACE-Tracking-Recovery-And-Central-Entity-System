"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { getApiErrorMessage } from "@/services/api";
import { adminService } from "@/services/admin.service";
import { getStoredSession } from "@/services/auth.service";

export default function CreateCaseOfficerPage() {
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const session = getStoredSession();
      if (!session) throw new Error("Please sign in again.");
      const created = await adminService(session.accessToken).createCaseOfficer(form);
      setMessage(`${created.name} was created successfully.`);
      setForm({ name: "", username: "", email: "", password: "" });
    } catch (requestError: unknown) {
      setError(getApiErrorMessage(requestError) || (requestError instanceof Error ? requestError.message : "Unable to create Case Officer."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout title="Create Case Officer">
      <Link href="/admin/case-officers" className="text-sm font-bold text-teal-700">← Back to Case Officers</Link>
      <section className="mt-5 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {error && <div role="alert" className="alert alert-error mb-5">{error}</div>}
        {message && <div role="status" className="alert alert-success mb-5">{message}</div>}
        <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
          {[
            ["name", "Full name", "text"],
            ["username", "Username", "text"],
            ["email", "Email", "email"],
            ["password", "Password", "password"],
          ].map(([field, label, type]) => (
            <label key={field} className="form-control block">
              <span className="mb-2 text-sm font-semibold text-slate-700">{label}</span>
              <input
                className="input input-bordered h-12 w-full rounded-xl border-slate-300 bg-white"
                type={type}
                value={form[field as keyof typeof form]}
                onChange={(event) => update(field as keyof typeof form, event.target.value)}
                autoComplete={field === "password" ? "new-password" : field}
                minLength={field === "password" ? 8 : undefined}
                required
              />
            </label>
          ))}
          <button type="submit" className="btn btn-primary w-full rounded-xl border-0 bg-teal-700 text-white hover:bg-teal-800 sm:col-span-2" disabled={loading}>
            {loading ? <span className="loading loading-spinner loading-sm" /> : "Create Case Officer"}
          </button>
        </form>
      </section>
    </AdminLayout>
  );
}
