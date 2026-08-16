import { getAllPosts, getAllTags } from '@/lib/blog';
import { BlogClient } from './BlogClient';

export const metadata = {
  title: 'Blog — Apeksha Dave',
  description: 'Articles and essays on AI/ML, computer vision, startups, and system design by Apeksha Dave.',
};

export default function BlogPage() {
  const posts = getAllPosts();
  const allTags = getAllTags();

  return <BlogClient posts={posts} allTags={allTags} />;
}
