import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export interface PostData {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  author: string;
  image?: string;
  content?: string;
  readingTime?: number; // NEW: Add reading time estimation
}

// Cache for posts data (improves performance)
let cachedPosts: PostData[] | null = null;

export function getSortedPostsData(): PostData[] {
  // Return cached data if available in production
  if (process.env.NODE_ENV === 'production' && cachedPosts) {
    return cachedPosts;
  }

  // Ensure directory exists
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const matterResult = matter(fileContents);

      // Calculate reading time (average 200 words per minute)
      const wordCount = matterResult.content.split(/\s+/).length;
      const readingTime = Math.ceil(wordCount / 200);

      return {
        slug,
        title: matterResult.data.title || 'Untitled',
        date: matterResult.data.date || '',
        excerpt: matterResult.data.excerpt || '',
        tags: matterResult.data.tags || [],
        author: matterResult.data.author || 'Anonymous',
        image: matterResult.data.image,
        readingTime,
      };
    });

  const sortedPosts = allPostsData.sort((a, b) => {
    return a.date < b.date ? 1 : -1; // Simplified comparison
  });

  // Cache in production
  if (process.env.NODE_ENV === 'production') {
    cachedPosts = sortedPosts;
  }

  return sortedPosts;
}

export async function getPostData(slug: string): Promise<PostData> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  
  // Better error handling
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Post not found: ${slug}`);
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);

  const processedContent = await remark()
    .use(remarkGfm)
    .use(html, { sanitize: false })
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  // Calculate reading time
  const wordCount = matterResult.content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  return {
    slug,
    title: matterResult.data.title || 'Untitled',
    date: matterResult.data.date || '',
    excerpt: matterResult.data.excerpt || '',
    tags: matterResult.data.tags || [],
    author: matterResult.data.author || 'Anonymous',
    image: matterResult.data.image,
    content: contentHtml,
    readingTime,
  };
}

export function getAllPostSlugs() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      return {
        slug: fileName.replace(/\.md$/, ''),
      };
    });
}

export function getPostsByTag(tag: string): PostData[] {
  const allPosts = getSortedPostsData();
  return allPosts.filter((post) => post.tags.includes(tag));
}

export function getAllTags(): string[] {
  const allPosts = getSortedPostsData();
  const tags = new Set<string>();
  allPosts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
}

// NEW: Get related posts based on tags
export function getRelatedPosts(currentSlug: string, currentTags: string[], limit = 3): PostData[] {
  const allPosts = getSortedPostsData();
  
  return allPosts
    .filter((post) => post.slug !== currentSlug)
    .map((post) => {
      const commonTags = post.tags.filter((tag) => currentTags.includes(tag));
      return { post, score: commonTags.length };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ post }) => post);
}
