import { prisma } from "@/lib/prisma";
import CommentAdminClient from "./CommentAdminClient";

export default async function AdminCommentsPage() {
  const raw = await prisma.comment.findMany({
    where: { parentId: null },
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    include: {
      contentRel: { select: { id: true, title: true, slug: true } },
      replies: { orderBy: { createdAt: "asc" } },
    },
  });

  const comments = raw.map((c) => ({
    ...c,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
    replies: c.replies.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    })),
  }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">留言管理</h1>
        <span className="text-sm text-[var(--muted)]">
          共 {comments.length} 条留言
        </span>
      </div>

      <CommentAdminClient comments={comments} />
    </div>
  );
}
