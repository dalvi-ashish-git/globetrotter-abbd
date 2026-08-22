const posts = [
  { title: '3-week Italy route', author: 'Maya', likes: 124 },
  { title: 'Budget-friendly Seoul guide', author: 'Theo', likes: 84 },
  { title: 'Weekend in Kyoto', author: 'Nina', likes: 61 },
];

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Community</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Shared trips</h1>
      </header>

      <div className="grid gap-5">
        {posts.map((post) => (
          <article key={post.title} className="glass-panel p-5">
            <div className="mb-4 h-40 rounded-2xl bg-gradient-to-br from-slate-200 via-slate-100 to-brand-100" />
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{post.title}</h2>
                <p className="mt-1 text-sm text-slate-500">by {post.author}</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                {post.likes} likes
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
