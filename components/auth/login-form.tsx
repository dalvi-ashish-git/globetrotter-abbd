'use client';

import { AuthCard } from './auth-card';

export function LoginForm() {
  return (
    <AuthCard title="Login" className="max-w-[360px]">
      <form className="space-y-5">
        <div className="flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-emerald-200 bg-emerald-50 text-[11px] font-medium uppercase tracking-wide text-slate-500 shadow-inner">
            Photo
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-600">Username</label>
          <input
            type="text"
            placeholder="Username"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-600">Password</label>
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="rounded-lg border border-emerald-600 bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-200"
          >
            Login
          </button>
        </div>
      </form>
    </AuthCard>
  );
}
