"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ChangePasswordForm from "@/components/ChangePasswordForm";
import { getStoredSession } from "@/services/auth.service";

export default function VolunteerSettingsPage() {
  const router = useRouter();
  useEffect(() => {
    const session = getStoredSession();
    if (!session) router.replace("/#login");
    else if (session.role !== "VOLUNTEER") router.replace(`/${session.role === "CASE_OFFICER" ? "case-officer" : session.role.toLowerCase()}/dashboard`);
  }, [router]);
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-8">
      <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <a href="/volunteer/dashboard" className="text-sm font-bold text-teal-700">← Back to dashboard</a>
        <h1 className="mt-6 text-2xl font-extrabold text-slate-950">Volunteer Account Settings</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Change the password for your own Volunteer account.</p>
        <div className="mt-6"><ChangePasswordForm endpoint="/volunteer/change-password" /></div>
      </section>
    </main>
  );
}
