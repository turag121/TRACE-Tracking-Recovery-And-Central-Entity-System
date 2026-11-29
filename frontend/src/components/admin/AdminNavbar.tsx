"use client";

import { getStoredSession } from "@/services/auth.service";

export default function AdminNavbar({
  title,
  onMenu,
}: {
  title: string;
  onMenu: () => void;
}) {
  const session = typeof window === "undefined" ? null : getStoredSession();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-[72px] items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <button type="button" className="btn btn-square btn-ghost lg:hidden" aria-label="Open admin menu" onClick={onMenu}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-6">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">TRACE Administration</p>
            <h1 className="text-lg font-extrabold text-slate-950 sm:text-xl">{title}</h1>
          </div>
        </div>
        {session && (
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-slate-800">{session.username}</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <div className="avatar placeholder">
              <div className="grid size-10 place-items-center rounded-full bg-teal-100 text-sm font-extrabold text-teal-800">
                {session.username.slice(0, 2).toUpperCase()}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
