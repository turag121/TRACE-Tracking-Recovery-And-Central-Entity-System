"use client";

import { FormEvent, useState } from "react";
import { api, getApiErrorMessage } from "@/services/api";
import { getStoredSession } from "@/services/auth.service";

export default function ChangePasswordForm({
  endpoint,
  title = "Change Password",
}: {
  endpoint: string;
  title?: string;
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }
    const session = getStoredSession();
    if (!session) {
      setError("Please sign in again.");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.patch<{ message: string }>(
        endpoint,
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${session.accessToken}` } },
      );
      setMessage(data.message || "Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (requestError: unknown) {
      setError(getApiErrorMessage(requestError) || "Unable to change password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-xl space-y-5">
      {error && <div role="alert" className="alert alert-error text-sm">{error}</div>}
      {message && <div role="status" className="alert alert-success text-sm">{message}</div>}
      <label className="form-control block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">Current Password</span>
        <input className="input input-bordered h-12 w-full rounded-xl border-slate-300 bg-white" type={visible ? "text" : "password"} value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} autoComplete="current-password" required />
      </label>
      <label className="form-control block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">New Password</span>
        <input className="input input-bordered h-12 w-full rounded-xl border-slate-300 bg-white" type={visible ? "text" : "password"} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} autoComplete="new-password" minLength={8} required />
      </label>
      <label className="form-control block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">Confirm New Password</span>
        <input className="input input-bordered h-12 w-full rounded-xl border-slate-300 bg-white" type={visible ? "text" : "password"} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" minLength={8} required />
      </label>
      <button type="button" className="text-sm font-semibold text-teal-700" onClick={() => setVisible((value) => !value)}>
        {visible ? "Hide passwords" : "Show passwords"}
      </button>
      <button type="submit" className="btn btn-primary h-12 w-full rounded-xl border-0 bg-teal-700 text-white hover:bg-teal-800" disabled={loading}>
        {loading ? <span className="loading loading-spinner loading-sm" /> : title}
      </button>
    </form>
  );
}
