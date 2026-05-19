import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";
import Link from "next/link";
import CommentSection from "@/components/CommentSection";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.content.findFirst({
    where: { slug, type: "BLOG", status: "PUBLISHED" },
  });

  if (!post) notFound();

  const tags = post.tags ? JSON.parse(post.tags) : [];

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link
        href="/blog"
        className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
      >
        ← 返回博客列表
      </Link>

      <article className="mt-4">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>

        <div className="flex items-center gap-3 mb-6 text-sm text-[var(--muted)]">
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
                  className="px-2 py-0.5 rounded-full text-xs bg-[var(--primary-light)] text-[var(--primary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]">
          <MarkdownRenderer content={post.content} />
        </div>
      </article>

      <CommentSection contentId={post.id} />
    </div>
  );
}
