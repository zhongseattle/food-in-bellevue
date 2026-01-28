import { getSortedPostsData } from '@/lib/posts';
import { BlogList } from '@/components/BlogList';

export default function Home() {
  const posts = getSortedPostsData();

  return <BlogList posts={posts} />;
}
