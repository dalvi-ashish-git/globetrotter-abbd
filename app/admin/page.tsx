export default function AdminPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Analytics</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Admin dashboard</h1>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Users</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">214</div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Trips</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">38</div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Engagement</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">84%</div>
        </div>
      </div>
    </div>
  );
}
