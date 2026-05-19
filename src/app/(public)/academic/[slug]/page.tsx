import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";
import CommentSection from "@/components/CommentSection";

export default async function AcademicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await prisma.content.findFirst({
    where: {
      slug,
      status: "PUBLISHED",
      type: { in: ["PROJECT", "PAGE"] },
    },
  });

  if (!content) notFound();

  const tags = content.tags ? JSON.parse(content.tags) : [];

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">{content.title}</h1>

      {tags.length > 0 && (
        <div className="flex gap-2 mb-6">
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

      <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]">
        <MarkdownRenderer content={content.content} />
      </div>

      <CommentSection contentId={content.id} />
    </div>
  );
}
