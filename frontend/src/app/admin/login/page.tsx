"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BrandMark from "@/components/BrandMark";
import { getStoredSession, loginAsAdmin } from "@/services/auth.service";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = getStoredSession();
    if (session?.role === "ADMIN") router.replace("/admin/dashboard");
  }, [router]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Enter your username and password.");
      return;
    }
    setLoading(true);
    try {
      await loginAsAdmin(username.trim(), password);
      router.replace("/admin/dashboard");
    } catch (loginError: unknown) {
      setError(loginError instanceof Error ? loginError.message : "Admin sign-in failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen flex-1 bg-[#071b33] px-5 py-10 sm:px-8 lg:grid-cols-[1fr_520px] lg:px-0 lg:py-0">
      <section className="hidden lg:flex lg:flex-col lg:justify-between lg:p-14">
        <BrandMark inverse />
        <div className="max-w-xl pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">TRACE Administration</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-tight tracking-tight text-white">
            Responsible oversight for every case.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            Manage platform users, reports, complaints, investigations, and system activity from one secure workspace.
          </p>
        </div>
        <p className="text-xs text-slate-500">Authorized administrators only</p>
      </section>
      <section className="flex items-center justify-center lg:bg-slate-50">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-950/20 sm:p-9">
          <div className="lg:hidden"><BrandMark /></div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-teal-700 lg:mt-0">Secure sign-in</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">Admin login</h2>
          {error && <div role="alert" className="alert alert-error mt-6 text-sm">{error}</div>}
          <form onSubmit={submit} className="mt-7 space-y-5">
            <label className="form-control block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Username</span>
              <input className="input input-bordered h-12 w-full rounded-xl border-slate-300 bg-white" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required />
            </label>
            <label className="form-control block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
              <span className="relative block">
                <input className="input input-bordered h-12 w-full rounded-xl border-slate-300 bg-white pr-12" type={visible ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
                <button type="button" className="absolute right-0 top-0 grid size-12 place-items-center text-slate-500" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible((value) => !value)}>
                  {visible ? "Hide" : "Show"}
                </button>
              </span>
            </label>
            <button type="submit" className="btn btn-primary h-12 w-full rounded-xl border-0 bg-teal-700 text-base text-white hover:bg-teal-800" disabled={loading}>
              {loading ? <span className="loading loading-spinner loading-sm" /> : "Sign in"}
            </button>
          </form>
          <Link href="/#login" className="mt-6 block text-center text-sm font-semibold text-teal-700 hover:underline">Return to TRACE</Link>
        </div>
      </section>
    </main>
  );
}
