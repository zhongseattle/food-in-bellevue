import Link from 'next/link';
import { getAllTags, getSortedPostsData } from '@/lib/posts';

export const metadata = {
  title: 'Tags | Food in Bellevue',
  description: 'Browse posts by tag',
};

export default function TagsPage() {
  const tags = getAllTags();
  const posts = getSortedPostsData();
  
  // Count posts per tag
  const tagCounts = tags.map((tag) => {
    const count = posts.filter((post) => post.tags.includes(tag)).length;
    return { tag, count };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Browse by Tag</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Find posts organized by topic
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {tagCounts.map(({ tag, count }) => (
          <Link
            key={tag}
            href={`/tags/${tag}`}
            className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg transition-shadow group"
          >
            <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {tag}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {count} {count === 1 ? 'post' : 'posts'}
            </p>
          </Link>
        ))}
      </div>

      {tags.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No tags available yet.
          </p>
        </div>
      )}
    </div>
  );
}
