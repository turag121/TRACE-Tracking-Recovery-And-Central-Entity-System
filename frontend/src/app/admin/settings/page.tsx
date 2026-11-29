"use client";

import AdminLayout from "@/components/admin/AdminLayout";
import ChangePasswordForm from "@/components/ChangePasswordForm";

export default function AdminSettingsPage() {
  return (
    <AdminLayout title="Account Settings">
      <section className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">Security</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-950">Change Password</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Update the password for your currently authenticated Admin account.</p>
        <div className="mt-6"><ChangePasswordForm endpoint="/admin/auth/change-password" /></div>
      </section>
    </AdminLayout>
  );
}
