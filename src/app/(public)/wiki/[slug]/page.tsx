import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";
import CommentSection from "@/components/CommentSection";

export default async function WikiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await prisma.content.findFirst({
    where: { slug, type: "WIKI_ENTRY", status: "PUBLISHED" },
  });

  if (!content) notFound();

  const tags = content.tags ? JSON.parse(content.tags) : [];

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-6">
        <span className="text-xs text-[var(--muted)]">Wiki 条目</span>
        <h1 className="text-3xl font-bold mt-1">{content.title}</h1>
        {tags.length > 0 && (
          <div className="flex gap-2 mt-3">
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
        <MarkdownRenderer content={content.content} />
      </div>

      <CommentSection contentId={content.id} />
    </div>
  );
}
