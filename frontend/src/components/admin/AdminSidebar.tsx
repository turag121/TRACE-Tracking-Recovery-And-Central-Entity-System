"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearStoredSession } from "@/services/auth.service";
import BrandMark from "@/components/BrandMark";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/admin/users", label: "User Management", icon: "users" },
  { href: "/admin/reports", label: "Missing Person Reports", icon: "report" },
  { href: "/admin/case-officers", label: "Case Officers", icon: "shield" },
  { href: "/admin/complaints", label: "Complaints", icon: "message" },
  { href: "/admin/suspicious-reports", label: "Suspicious Reports", icon: "warning" },
  { href: "/admin/activity-logs", label: "Activity Logs", icon: "clock" },
  { href: "/admin/statistics", label: "Statistics", icon: "chart" },
  { href: "/admin/settings", label: "Account Settings", icon: "shield" },
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    grid: "M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z",
    users: "M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20m6-8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm6-6.5a3 3 0 0 1 0 5.8m2 3.2a3.5 3.5 0 0 1 2 3.2V20",
    report: "M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Zm0-10.5A1.5 1.5 0 1 0 12 7.5a1.5 1.5 0 0 0 0 3Z",
    shield: "M12 3 5 6v5c0 4.6 3 8 7 10 4-2 7-5.4 7-10V6l-7-3Zm-3 9 2 2 4-4",
    message: "M4 5h16v12H9l-5 4V5Zm4 4h8m-8 4h5",
    warning: "M12 3 2.7 20h18.6L12 3Zm0 6v5m0 3h.01",
    clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    chart: "M4 20V10h4v10m2 0V4h4v16m2 0v-7h4v7",
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
      <path d={paths[name]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AdminSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  function logout() {
    clearStoredSession();
    router.replace("/");
  }

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-[#071b33] px-4 py-5 text-slate-300 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="px-2">
          <BrandMark inverse />
        </div>
        <p className="mt-8 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">Administration</p>
        <nav className="mt-3 space-y-1">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-teal-500 text-white shadow-lg shadow-teal-950/20" : "text-slate-300 hover:bg-white/[0.06] hover:text-white"}`}
              >
                <Icon name={link.icon} />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <button type="button" onClick={logout} className="mt-auto flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-300 transition hover:bg-red-400/10 hover:text-red-200">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
            <path d="M10 5H5v14h5m4-3 4-4-4-4m4 4H9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Logout
        </button>
      </aside>
    </>
  );
}
