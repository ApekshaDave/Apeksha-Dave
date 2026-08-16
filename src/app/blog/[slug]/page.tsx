import { getPostBySlug, getAllPosts } from '@/lib/blog';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };

  return {
    title: `${post.title} — Apeksha Dave`,
    description: post.excerpt,
  };
}

export default function PostDetailPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto space-y-8">
      {/* Back Link */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-stone-500 hover:text-navy-700 dark:hover:text-navy-accent transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all posts</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-4 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 dark:text-stone-400">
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

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 dark:text-stone-100 leading-tight">
          {post.title}
        </h1>

        <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed font-sans pt-2">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium bg-[#F0EAE1] dark:bg-[#2D2D2D] text-stone-700 dark:text-stone-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* MDX Body Content */}
      <div className="prose prose-stone dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-bold prose-a:text-navy-700 dark:prose-a:text-navy-accent prose-code:bg-stone-200 dark:prose-code:bg-stone-800 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-img:rounded-xl">
        <MDXRemote source={post.content} />
      </div>

      {/* Post Footer */}
      <footer className="pt-8 border-t border-[#E8E2D8] dark:border-[#2D2D2D] flex items-center justify-between text-xs text-stone-500">
        <span>Written by Apeksha Dave</span>
        <Link
          href="/blog"
          className="text-navy-700 dark:text-navy-accent font-semibold hover:underline"
        >
          ← Explore more articles
        </Link>
      </footer>
    </article>
  );
}
