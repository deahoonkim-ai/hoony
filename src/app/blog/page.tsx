import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export const metadata = {
  title: '블로그 | 김대훈',
  description: '김대훈의 블로그 - 기술, 세계, 경제 등 다양한 주제의 글',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="bg-gradient-to-b from-gray-950 via-purple-950 to-gray-950 text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 md:px-8 pt-28 pb-16">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
          블로그
        </h1>
        <p className="text-gray-400 mb-12">최신 뉴스와 생각을 공유합니다.</p>

        <div className="flex flex-col gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-purple-500/40 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300">
                  {post.category}
                </span>
                <time className="text-xs text-gray-500">{post.date}</time>
              </div>
              <h2 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors mb-2">
                {post.title}
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                {post.summary}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
