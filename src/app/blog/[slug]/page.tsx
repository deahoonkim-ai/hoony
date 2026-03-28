import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getAllSlugs } from '@/lib/posts';

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: '글을 찾을 수 없습니다' };
  return {
    title: `${post.title} | 김대훈 블로그`,
    description: post.summary,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="bg-gradient-to-b from-gray-950 via-purple-950 to-gray-950 text-white min-h-screen">
      <article className="max-w-3xl mx-auto px-4 md:px-8 pt-28 pb-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-purple-300 transition-colors mb-8"
        >
          ← 블로그 목록
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300">
            {post.category}
          </span>
          <time className="text-xs text-gray-500">{post.date}</time>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap gap-2 mb-10">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div
          className="prose prose-invert prose-purple max-w-none
            prose-headings:text-white prose-headings:font-semibold
            prose-p:text-gray-300 prose-p:leading-relaxed
            prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white
            prose-li:text-gray-300
            prose-blockquote:border-purple-500/40 prose-blockquote:text-gray-400
            prose-hr:border-white/10"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>
    </main>
  );
}
