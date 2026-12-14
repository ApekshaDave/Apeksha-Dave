import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, CalendarClock, Sparkles, ArrowRight } from 'lucide-react';
import { BLOG_POSTS_ENABLED, getAllPosts, getAllTags } from '@/lib/blog';
import { BlogClient } from './BlogClient';

export const metadata = {
  title: 'Blog — Apeksha Dave',
  description: 'Coming soon — a new blog post every month on Software Engineering, Backend Development, AI/ML, and building projects by Apeksha Dave.',
};

export default function BlogPage() {
  const posts = BLOG_POSTS_ENABLED ? getAllPosts() : [];
  if (posts.length > 0) {
    const allTags = getAllTags();
    return <BlogClient posts={posts} allTags={allTags} />;
  }

  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF6FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#201830] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54]">
        <div className="space-y-2.5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#1D172B] text-[#5C3B88] dark:text-[#D8C7FC] border border-[#E2D4FA] dark:border-[#3A2E54]">
            <BookOpen className="w-3.5 h-3.5 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
            <span>Writing &amp; Monthly Notes</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
            Apeksha&apos;s Blog <span className="text-[#7D58C9] dark:text-[#9B7CE3] font-normal">♡</span>
          </h1>
          <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-sm sm:text-base max-w-xl">
            Notes on Software Engineering, Backend Development, AI/ML, and learning in public.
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

      {/* Coming Soon Monthly Card */}
      <section className="p-6 sm:p-12 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm text-center space-y-6">
        <div className="mx-auto w-20 h-20 rounded-3xl overflow-hidden border-2 border-[#E2D4FA] dark:border-[#3A2E54] shadow-sm relative">
          <Image
            src="/images/profile-anya.jpg"
            alt="Apeksha writing soon"
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>

        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EFE8FC] dark:bg-[#2A2040] text-[#5C3B88] dark:text-[#D8C7FC]">
          <CalendarClock className="w-4 h-4 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
          <span>Monthly Series</span>
        </div>

        <div className="space-y-3 max-w-lg mx-auto">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
            Coming Soon — A New Blog Post Every Month ♡
          </h2>
          <p className="text-sm sm:text-base text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
            I&apos;m currently writing and putting together my first set of posts. Check back every month for a fresh article on Software Engineering, Backend systems, AI/ML, and dev stories!
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          {['Backend Development', 'AI & Machine Learning', 'Software Engineering', 'Dev Journey Notes'].map((topic) => (
            <span
              key={topic}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F6F2FF] dark:bg-[#281F3D] text-[#4C3570] dark:text-[#D8C7FC] border border-[#E8DFFA] dark:border-[#3A2E54]"
            >
              <Sparkles className="w-3 h-3 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
              <span>{topic}</span>
            </span>
          ))}
        </div>

        <div className="pt-4">
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-sm font-semibold shadow-sm transition-all motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
          >
            <span>Explore My Projects Meanwhile</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
