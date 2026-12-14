'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/blog';
import { ArrowRight, Tag, Search, BookOpen, X } from 'lucide-react';

interface BlogClientProps {
  posts: BlogPost[];
  allTags: string[];
}

export function BlogClient({ posts, allTags }: BlogClientProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return counts;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
      if (!matchesTag) return false;
      if (!normalizedQuery) return true;
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [posts, selectedTag, searchQuery]);

  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF6FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#201830] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54]">
        <div className="space-y-2.5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#1D172B] text-[#5C3B88] dark:text-[#D8C7FC] border border-[#E2D4FA] dark:border-[#3A2E54]">
            <BookOpen className="w-3.5 h-3.5 text-[#9B7CE3]" />
            <span>Writing &amp; Essays</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
            Apeksha&apos;s Blog <span className="text-[#9B7CE3] font-normal">♡</span>
          </h1>
          <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-sm sm:text-base max-w-xl">
            Thoughts on AI research, building tech startups, vision transformers, and system architecture.
          </p>
        </div>

        <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-white dark:border-[#3A2E54] shadow-md flex-shrink-0">
          <Image
            src="/images/study-anya.jpg"
            alt="Writing and studying notes"
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
      </div>

      {/* Filter Controls */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#8E7FA8]" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search articles by title, keyword, or tag"
            placeholder="Search articles by title, keyword, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 rounded-full bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] text-sm text-[#2E2042] dark:text-[#F5F0FF] placeholder-[#8E7FA8] focus:outline-none focus:ring-2 focus:ring-[#9B7CE3]/50 transition-all shadow-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#7B6B96] hover:text-[#2E2042] dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Tag Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-[#695B82] dark:text-[#B6ABD0] font-semibold flex items-center gap-1 mr-1">
            <Tag className="w-3 h-3 text-[#9B7CE3]" aria-hidden="true" />
            Tags:
          </span>
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            aria-pressed={selectedTag === null}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedTag === null
                ? 'bg-[#5C3B88] text-white dark:bg-[#9B7CE3] dark:text-[#14101D]'
                : 'bg-[#EFE8FC] dark:bg-[#261D3A] text-[#4C3570] dark:text-[#D8C7FC] hover:bg-[#E2D4FA] dark:hover:bg-[#34284D]'
            }`}
          >
            All ({posts.length})
          </button>
          {allTags.map((tag) => {
            const count = tagCounts.get(tag) ?? 0;
            const isSelected = selectedTag === tag;
            return (
              <button
                type="button"
                key={tag}
                onClick={() => setSelectedTag(isSelected ? null : tag)}
                aria-pressed={isSelected}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-[#5C3B88] text-white dark:bg-[#9B7CE3] dark:text-[#14101D]'
                    : 'bg-[#EFE8FC] dark:bg-[#261D3A] text-[#4C3570] dark:text-[#D8C7FC] hover:bg-[#E2D4FA] dark:hover:bg-[#34284D]'
                }`}
              >
                {tag} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Posts List */}
      <div className="grid gap-5">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] hover:border-[#B89CF8] dark:hover:border-[#7D58C9] hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#7B6B96] dark:text-[#A99BC8] mb-2">
                <time>{post.date}</time>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF] group-hover:text-[#7D58C9] dark:group-hover:text-[#C4B5FD] transition-colors leading-snug">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-3 text-[#5A4E6E] dark:text-[#C5BADB] text-sm leading-relaxed">
                {post.excerpt}
              </p>

              <div className="mt-5 pt-4 border-t border-[#EFE8FA] dark:border-[#2E2442] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F4EEFF] dark:bg-[#281F3D] text-[#5C3B88] dark:text-[#D8C7FC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-semibold text-[#5C3B88] dark:text-[#C4B5FD] inline-flex items-center space-x-1 group-hover:translate-x-1 transition-transform"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="p-12 text-center rounded-3xl border border-dashed border-[#D8C7FC] dark:border-[#3A2E54] bg-white/50 dark:bg-[#1D172B]/50 space-y-3">
            <p className="text-[#695B82] dark:text-[#B6ABD0] text-sm">
              No articles found matching your filter criteria.
            </p>
            {(selectedTag !== null || searchQuery !== '') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTag(null);
                  setSearchQuery('');
                }}
                className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#EFE8FC] dark:bg-[#261D3A] text-[#5C3B88] dark:text-[#D8C7FC] hover:bg-[#E2D4FA] dark:hover:bg-[#34284D] transition-colors"
              >
                Reset filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
