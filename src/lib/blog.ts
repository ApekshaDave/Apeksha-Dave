import fs from 'fs';
import path from 'path';
import { cache } from 'react';
import matter from 'gray-matter';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  content: string;
  draft?: boolean;
}

// Keep blog posts restricted while /blog is in "Coming Soon" mode.
export const BLOG_POSTS_ENABLED = false;

const postsDirectory = path.resolve(process.cwd(), 'content', 'posts');
const VALID_SLUG_REGEX = /^[a-zA-Z0-9_-]+$/;
const SUPPORTED_EXTENSIONS = ['.mdx', '.md'] as const;

const disabledEngine = (name: string) => () => {
  throw new Error(`Frontmatter engine "${name}" is disabled for security reasons.`);
};

/**
 * Restrict gray-matter engines so JavaScript frontmatter (---js / ---javascript)
 * cannot be evaluated via eval().
 */
const SAFE_MATTER_OPTIONS = {
  engines: {
    js: disabledEngine('js'),
    javascript: disabledEngine('javascript'),
    coffee: disabledEngine('coffee'),
    coffeescript: disabledEngine('coffeescript'),
    cson: disabledEngine('cson'),
  },
};

function isPathInsideDirectory(targetPath: string, baseDir: string): boolean {
  const realBase = fs.realpathSync(baseDir);
  const realTarget = fs.realpathSync(targetPath);
  return realTarget.startsWith(`${realBase}${path.sep}`);
}

function resolveSafePostPath(slug: string): string | null {
  if (!slug || !VALID_SLUG_REGEX.test(slug)) {
    return null;
  }

  if (!fs.existsSync(postsDirectory)) {
    return null;
  }

  for (const ext of SUPPORTED_EXTENSIONS) {
    const candidatePath = path.resolve(postsDirectory, `${slug}${ext}`);
    if (!candidatePath.startsWith(`${postsDirectory}${path.sep}`)) {
      continue;
    }
    if (!fs.existsSync(candidatePath)) {
      continue;
    }
    const stats = fs.lstatSync(candidatePath);
    if (!stats.isFile() || stats.isSymbolicLink()) {
      continue;
    }
    if (!isPathInsideDirectory(candidatePath, postsDirectory)) {
      continue;
    }
    return candidatePath;
  }

  return null;
}

function parsePostFile(slug: string, filePath: string): BlogPost {
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents, SAFE_MATTER_OPTIONS);

  const tags = Array.isArray(data.tags)
    ? data.tags.filter((tag): tag is string => typeof tag === 'string')
    : [];

  return {
    slug,
    title: typeof data.title === 'string' && data.title.trim() ? data.title : 'Untitled Post',
    date: typeof data.date === 'string' ? data.date : '',
    excerpt: typeof data.excerpt === 'string' ? data.excerpt : '',
    tags,
    readTime: typeof data.readTime === 'string' && data.readTime.trim() ? data.readTime : '5 min read',
    content,
    draft: data.draft === true || data.published === false,
  };
}

const getCachedPostBySlug = cache(
  (slug: string, includeDrafts: boolean): BlogPost | null => {
    try {
      const safePath = resolveSafePostPath(slug);
      if (!safePath) {
        return null;
      }

      const post = parsePostFile(slug, safePath);
      if (!includeDrafts && post.draft) {
        return null;
      }

      return post;
    } catch {
      return null;
    }
  }
);

const getCachedAllPosts = cache((includeDrafts: boolean): BlogPost[] => {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData: BlogPost[] = [];

  for (const fileName of fileNames) {
    if (!fileName.endsWith('.mdx') && !fileName.endsWith('.md')) {
      continue;
    }

    const slug = fileName.replace(/\.mdx?$/, '');
    const post = getCachedPostBySlug(slug, true);
    if (!post) {
      continue;
    }
    if (!includeDrafts && post.draft) {
      continue;
    }
    allPostsData.push(post);
  }

  // Sort posts by timestamp descending with lexicographical tie-breaker
  return allPostsData.sort((a, b) => {
    const timeA = a.date ? Date.parse(a.date) : NaN;
    const timeB = b.date ? Date.parse(b.date) : NaN;
    if (!Number.isNaN(timeA) && !Number.isNaN(timeB)) {
      return timeB - timeA;
    }
    if (a.date === b.date) return 0;
    return a.date < b.date ? 1 : -1;
  });
});

export function getAllPosts(options?: { includeDrafts?: boolean }): BlogPost[] {
  const includeDrafts = options?.includeDrafts ?? false;
  if (!BLOG_POSTS_ENABLED && !includeDrafts) {
    return [];
  }
  return getCachedAllPosts(includeDrafts);
}

export function getPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): BlogPost | null {
  const includeDrafts = options?.includeDrafts ?? false;
  if (!BLOG_POSTS_ENABLED && !includeDrafts) {
    return null;
  }
  return getCachedPostBySlug(slug, includeDrafts);
}

export const getAllTags = cache((): string[] => {
  const posts = getAllPosts();
  const tagsSet = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tagsSet.add(tag));
  });
  return Array.from(tagsSet);
});
