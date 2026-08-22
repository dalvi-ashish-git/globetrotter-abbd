export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Account</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Profile</h1>
      </header>

      <div className="glass-panel p-6">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 text-xl font-bold text-white">
            AT
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Alex Traveler</h2>
            <p className="text-slate-500">alex@example.com</p>
          </div>
        </div>

        <form className="mt-8 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
            <input defaultValue="Alex Traveler" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Travel style</label>
            <input defaultValue="Culture + food" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500" />
          </div>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">Bio</label>
            <textarea defaultValue="I love slow travel, food markets, and multi-city adventures." rows={4} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="btn-primary">Save profile</button>
          </div>
        </form>
      </div>
    </div>
  );
}
