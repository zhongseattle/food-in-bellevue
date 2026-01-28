import Fuse from 'fuse.js';
import { PostData } from './posts';

export function searchPosts(posts: PostData[], query: string): PostData[] {
  if (!query.trim()) {
    return posts;
  }

  const fuse = new Fuse(posts, {
    keys: ['title', 'excerpt', 'tags', 'author'],
    threshold: 0.4,
    includeScore: true,
  });

  const results = fuse.search(query);
  return results.map((result) => result.item);
}
