interface SuggestionCard {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
}

const suggestions: SuggestionCard[] = [
  {
    id: '1',
    title: 'Alpine Paragliding Flight',
    category: 'Adventure',
    location: 'Interlaken, Switzerland',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Fushimi Inari Shrine Walk',
    category: 'Cultural',
    location: 'Kyoto, Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Colosseum & Roman Forum Tour',
    category: 'Historic',
    location: 'Rome, Italy',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '4',
    title: 'Blue Lagoon Geothermal Bath',
    category: 'Wellness',
    location: 'Reykjavík, Iceland',
    image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '5',
    title: 'Nusa Penida Coastal Speedboat',
    category: 'Nature',
    location: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '6',
    title: 'Eiffel Tower Sunset Picnic',
    category: 'Sightseeing',
    location: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400&auto=format&fit=crop',
  },
];

export function TripSuggestions() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Suggestions for Places to Visit / Activities to Perform
        </h2>
        <p className="text-xs text-slate-500">
          Inspiration for your stops and itinerary building.
        </p>
      </div>

      {/* 2x3 Wireframe Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {suggestions.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md"
          >
            <div className="relative h-40 w-full overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                {item.category}
              </span>
            </div>

            <div className="p-4">
              <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{item.title}</h3>
              <p className="mt-0.5 text-xs text-slate-500">{item.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}