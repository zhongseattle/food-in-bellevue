import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { PostData } from '@/lib/posts';

interface RelatedPostsProps {
  posts: PostData[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
      <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block"
          >
            <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              {post.image && (
                <div className="relative h-32 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {format(new Date(post.date), 'MMM d, yyyy')}
                  {post.readingTime && ` • ${post.readingTime} min read`}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
