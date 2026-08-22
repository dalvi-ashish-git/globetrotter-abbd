export function HeroBanner() {
  return (
    <div className="relative h-60 w-full overflow-hidden rounded-3xl bg-slate-900 shadow-sm md:h-72">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop')",
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
          Discover the world
        </span>
        <h1 className="mt-1 text-3xl font-black md:text-5xl">Your Next Adventure Awaits</h1>
        <p className="mt-2 max-w-xl text-sm text-slate-200">
          Design multi-city itineraries, track budgets, and explore curated destination guides in one place.
        </p>
      </div>
    </div>
  );
}