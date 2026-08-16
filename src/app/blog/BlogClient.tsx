'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BlogPost } from '@/lib/blog';
import { ArrowRight, Tag, Search } from 'lucide-react';

interface BlogClientProps {
  posts: BlogPost[];
  allTags: string[];
}

export function BlogClient({ posts, allTags }: BlogClientProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = posts.filter((post) => {
    const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-navy-700 dark:text-navy-accent font-sans">
          Writing & Essays
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 dark:text-stone-100">
          The Blog
        </h1>
        <p className="text-stone-600 dark:text-stone-300 text-base max-w-2xl">
          Thoughts on artificial intelligence research, building tech startups, vision transformers, 
          and system architecture.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="Search articles by title or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-navy-700 dark:focus:ring-navy-accent transition-all"
          />
        </div>

        {/* Tag Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-stone-500 dark:text-stone-400 font-medium flex items-center gap-1 mr-1">
            <Tag className="w-3 h-3" />
            Tags:
          </span>
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              selectedTag === null
                ? 'bg-navy-700 text-white dark:bg-navy-accent dark:text-stone-950 font-semibold'
                : 'bg-[#F0EAE1] dark:bg-[#2D2D2D] text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
            }`}
          >
            All ({posts.length})
          </button>
          {allTags.map((tag) => {
            const count = posts.filter((p) => p.tags.includes(tag)).length;
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(isSelected ? null : tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-navy-700 text-white dark:bg-navy-accent dark:text-stone-950 font-semibold'
                    : 'bg-[#F0EAE1] dark:bg-[#2D2D2D] text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                {tag} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Posts List */}
      <div className="grid gap-6">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] hover:border-stone-400 dark:hover:border-stone-600 transition-all shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 dark:text-stone-400 mb-2">
                <time>{post.date}</time>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-navy-700 dark:group-hover:text-navy-accent transition-colors leading-snug">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-3 text-stone-600 dark:text-stone-300 text-sm leading-relaxed">
                {post.excerpt}
              </p>

              <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#F0EAE1] dark:bg-[#2D2D2D] text-stone-700 dark:text-stone-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-semibold text-navy-700 dark:text-navy-accent inline-flex items-center space-x-1 group-hover:translate-x-1 transition-transform"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="p-12 text-center rounded-2xl border border-dashed border-stone-300 dark:border-stone-700">
            <p className="text-stone-500 dark:text-stone-400 text-sm">
              No articles found matching your filter criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
