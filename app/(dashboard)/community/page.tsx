"use client";

import { useState } from "react";

interface Post {
  title: string;
  author: string;
  likes: number;
}

const initialPosts: Post[] = [
  { title: '3-week Italy route', author: 'Maya', likes: 124 },
  { title: 'Budget-friendly Seoul guide', author: 'Theo', likes: 84 },
  { title: 'Weekend in Kyoto', author: 'Nina', likes: 61 },
];

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState(initialPosts);
  const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLike = (title: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.title === title) {
          const isCurrentlyLiked = likedPosts[title];
          setLikedPosts({ ...likedPosts, [title]: !isCurrentlyLiked });
          return {
            ...post,
            likes: isCurrentlyLiked ? post.likes - 1 : post.likes + 1,
          };
        }
        return post;
      })
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Community</p>
          <h1 className="mt-2 text-4xl font-black text-slate-900">Shared trips</h1>
        </div>
      </header>

      {/* Search and Action Bar (Using pure HTML elements to prevent missing component errors) */}
      <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-2xl border shadow-sm">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search community posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 bg-background"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <button className="px-3 py-2 text-sm border rounded-xl hover:bg-slate-50 font-medium">Group by</button>
          <button className="px-3 py-2 text-sm border rounded-xl hover:bg-slate-50 font-medium">Filter</button>
          <button className="px-3 py-2 text-sm border rounded-xl hover:bg-slate-50 font-medium">Sort by...</button>
        </div>
      </div>

      {/* Posts Grid List */}
      <div className="grid gap-5">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 text-slate-500 border rounded-2xl bg-white p-8 shadow-sm">
            No shared trips found matching your search.
          </div>
        ) : (
          filteredPosts.map((post) => {
            const isLiked = likedPosts[post.title];
            return (
              <article key={post.title} className="p-5 bg-white rounded-2xl border shadow-sm transition-all hover:shadow-md">
                <div className="mb-4 h-40 rounded-2xl bg-gradient-to-br from-slate-200 via-slate-100 to-brand-100 flex items-center justify-center text-slate-400 font-medium">
                  Trip Preview Banner
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{post.title}</h2>
                    <p className="mt-1 text-sm text-slate-500">by {post.author}</p>
                  </div>
                  <button
                    onClick={() => handleLike(post.title)}
                    className={`px-3 py-1.5 rounded-full border text-sm font-semibold transition-all ${
                      isLiked ? "bg-red-50 text-red-600 border-red-200" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    ❤️ {post.likes} likes
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}