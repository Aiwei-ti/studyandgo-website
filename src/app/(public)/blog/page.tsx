export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function BlogPage() {
  const posts = await prisma.content.findMany({
    where: { type: "BLOG", status: "PUBLISHED" },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">博客</h1>
      <p className="text-[var(--muted)] mb-8">零散记录与思考</p>

      {posts.length === 0 ? (
        <div className="p-8 text-center rounded-xl border border-dashed border-[var(--border)]">
          <p className="text-[var(--muted)]">暂无博客文章</p>
          <p className="text-sm text-[var(--muted)] mt-1">
            请在后台管理中新建博客条目
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => {
            const tags = post.tags ? JSON.parse(post.tags) : [];
            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="block p-5 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors"
              >
                <h2 className="text-lg font-semibold">{post.title}</h2>
                {post.summary && (
                  <p className="text-sm text-[var(--muted)] mt-1 line-clamp-2">
                    {post.summary}
                  </p>
                )}
                <div className="flex items-center gap-3 mt-2 text-xs text-[var(--muted)]">
                  <time>
                    {new Date(post.updatedAt).toLocaleDateString("zh-CN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  {tags.length > 0 && (
                    <div className="flex gap-1">
                      {tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="px-1.5 py-0.5 rounded bg-[var(--primary-light)] text-[var(--primary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
