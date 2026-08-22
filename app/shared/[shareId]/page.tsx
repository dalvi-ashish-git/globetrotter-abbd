export default async function SharedTripPage({
  params,
}: {
  params: Promise<{ shareId: string }>;
}) {
  const { shareId } = await params;

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="glass-panel p-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Shared itinerary</p>
          <h1 className="mt-3 text-4xl font-black text-slate-900">Public trip view</h1>
          <p className="mt-3 text-slate-600">Share ID: {shareId}</p>

          <div className="mt-8 rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-500 p-5 text-white">
            <div className="text-lg font-semibold">Europe in 12 Days</div>
            <div className="mt-2 text-sm text-white/80">Paris • Rome • Lisbon</div>
          </div>
        </div>
      </div>
    </main>
  );
}
