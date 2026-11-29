"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminNavbar from "@/components/admin/AdminNavbar";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { getStoredSession } from "@/services/auth.service";

export default function AdminLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const session = getStoredSession();
    if (!session || session.role !== "ADMIN") {
      router.replace("/admin/login");
      return;
    }
    setAuthorized(true);
  }, [router]);

  if (!authorized) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50" role="status">
        <span className="loading loading-spinner loading-lg text-teal-700" />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 lg:flex">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-w-0 flex-1">
        <AdminNavbar title={title} onMenu={() => setSidebarOpen(true)} />
        <div className="mx-auto max-w-[1440px] p-5 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
