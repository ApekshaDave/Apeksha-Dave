import { BLOG_POSTS_ENABLED, getPostBySlug, getAllPosts } from '@/lib/blog';
import { renderMathInMdx } from '@/lib/mdx-math';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  if (!BLOG_POSTS_ENABLED) {
    return [];
  }
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps) {
  if (!BLOG_POSTS_ENABLED) {
    return {
      title: 'Post Not Found',
      robots: { index: false, follow: false },
    };
  }

  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };

  return {
    title: `${post.title} — Apeksha Dave`,
    description: post.excerpt,
  };
}

export default function PostDetailPage({ params }: PostPageProps) {
  if (!BLOG_POSTS_ENABLED) {
    notFound();
  }

  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto space-y-8 p-6 sm:p-10 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm">
      {/* Back Link */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-[#5C3B88] dark:text-[#C4B5FD] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all posts</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-4 border-b border-[#EFE8FA] dark:border-[#2E2442] pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#7B6B96] dark:text-[#A99BC8]">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <time>{post.date}</time>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readTime}</span>
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF] leading-tight">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed pt-1">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-[#EFE8FC] dark:bg-[#2A2040] text-[#5C3B88] dark:text-[#D8C7FC]"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* MDX Body Content */}
      <div className="prose prose-stone dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-[#2E2042] dark:prose-headings:text-[#F5F0FF] prose-a:text-[#7D58C9] dark:prose-a:text-[#C4B5FD] prose-code:bg-[#F3EEFF] dark:prose-code:bg-[#2A2040] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-img:rounded-2xl">
        <MDXRemote
          source={renderMathInMdx(post.content)}
          options={{
            blockJS: true,
            blockDangerousJS: true,
          }}
        />
      </div>

      {/* Post Footer */}
      <footer className="pt-8 border-t border-[#EFE8FA] dark:border-[#2E2442] flex items-center justify-between text-xs text-[#7B6B96] dark:text-[#A99BC8]">
        <span>Written by Apeksha Dave ♡</span>
        <Link
          href="/blog"
          className="text-[#5C3B88] dark:text-[#C4B5FD] font-semibold hover:underline"
        >
          ← Explore more articles
        </Link>
      </footer>
    </article>
  );
}
