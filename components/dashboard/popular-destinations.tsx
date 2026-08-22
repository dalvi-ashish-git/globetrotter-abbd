import Link from 'next/link';

interface Destination {
  name: string;
  image: string;
  tag: string;
}

const defaultDestinations: Destination[] = [
  { name: 'Kyoto, Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400&auto=format&fit=crop', tag: 'Cultural' },
  { name: 'Reykjavík, Iceland', image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=400&auto=format&fit=crop', tag: 'Adventure' },
  { name: 'Paris, France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400&auto=format&fit=crop', tag: 'City Break' },
  { name: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&auto=format&fit=crop', tag: 'Relaxation' },
];

export function PopularDestinations({ destinations = defaultDestinations }: { destinations?: Destination[] }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Top Regional Spots</h2>
        <Link href="/search" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          Explore more
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {destinations.map((dest) => (
          <Link
            key={dest.name}
            href={`/search?q=${encodeURIComponent(dest.name)}`}
            className="group relative h-40 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm transition hover:shadow-md md:h-48"
          >
            <img
              src={dest.image}
              alt={dest.name}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <span className="rounded-md bg-white/20 px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm">
                {dest.tag}
              </span>
              <p className="mt-1 text-sm font-bold leading-snug">{dest.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}