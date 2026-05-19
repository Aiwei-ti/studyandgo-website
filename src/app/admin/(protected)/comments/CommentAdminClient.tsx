"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface Reply {
  id: string;
  authorName: string | null;
  content: string;
  createdAt: string;
}

interface Comment {
  id: string;
  authorName: string | null;
  authorEmail: string | null;
  content: string;
  isAnonymous: boolean;
  isPinned: boolean;
  createdAt: string;
  contentRel: { id: string; title: string; slug: string };
  replies: Reply[];
}

export default function CommentAdminClient({
  comments,
}: {
  comments: Comment[];
}) {
  const router = useRouter();
  const [replyForm, setReplyForm] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<Record<string, boolean>>({});

  async function handleTogglePin(comment: Comment) {
    await fetch(`/api/comments/${comment.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPinned: !comment.isPinned }),
    });
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("确定删除这条留言？回复也将一并删除。")) return;
    await fetch(`/api/comments/${id}`, { method: "DELETE" });
    router.refresh();
  }

  async function handleReply(commentId: string, contentId: string) {
    const replyContent = replyForm[commentId]?.trim();
    if (!replyContent) return;

    setSubmitting((prev) => ({ ...prev, [commentId]: true }));

    await fetch(`/api/comments/${commentId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ replyContent, contentId }),
    });

    setReplyForm((prev) => ({ ...prev, [commentId]: "" }));
    setSubmitting((prev) => ({ ...prev, [commentId]: false }));
    router.refresh();
  }

  return (
    <div className="space-y-3">
      {comments.length === 0 ? (
        <p className="text-sm text-[var(--muted)] text-center py-10">
          暂无留言
        </p>
      ) : (
        comments.map((comment) => (
          <div
            key={comment.id}
            className={`rounded-xl border ${
              comment.isPinned
                ? "border-[var(--primary)] bg-[var(--primary-light)]"
                : "border-[var(--border)] bg-[var(--card)]"
            } p-4`}
          >
            {/* Header info */}
            <div className="flex items-center gap-2 mb-2 text-sm">
              <span className="font-medium">
                {comment.isAnonymous ? (
                  <span className="text-[var(--muted)]">匿名访客</span>
                ) : (
                  comment.authorName || "访客"
                )}
              </span>
              {comment.isPinned && (
                <span className="text-xs px-1.5 py-0.5 rounded bg-[var(--primary)] text-white">
                  置顶
                </span>
              )}
              <span className="text-xs text-[var(--muted)]">
                {new Date(comment.createdAt).toLocaleString("zh-CN")}
              </span>
              {!comment.isAnonymous && comment.authorName && (
                <span className="text-xs text-[var(--muted)]">
                  · 身份: {comment.authorName}
                  {comment.authorEmail ? ` (${comment.authorEmail})` : ""}
                </span>
              )}
            </div>

            {/* Content reference */}
            <a
              href={`/${comment.contentRel.slug === "home" ? "" : comment.contentRel.slug}`}
              target="_blank"
              className="text-xs text-[var(--primary)] hover:underline block mb-1"
            >
              来自: {comment.contentRel.title}
            </a>

            {/* Comment text */}
            <p className="text-sm whitespace-pre-wrap mb-3">{comment.content}</p>

            {/* Replies */}
            {comment.replies.length > 0 && (
              <div className="mb-3 pl-3 border-l-2 border-[var(--border)] space-y-1">
                {comment.replies.map((reply) => (
                  <div key={reply.id} className="text-sm">
                    <span className="text-xs font-medium text-[var(--primary)]">
                      {reply.authorName || "管理员"}
                    </span>
                    <span className="text-xs text-[var(--muted)] ml-2">
                      {new Date(reply.createdAt).toLocaleString("zh-CN")}
                    </span>
                    <p className="text-[var(--muted)] text-xs mt-0.5">
                      {reply.content}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => handleTogglePin(comment)}
                className={`px-2 py-1 rounded hover:bg-[var(--primary-light)] transition-colors ${
                  comment.isPinned ? "text-[var(--primary)]" : "text-[var(--muted)]"
                }`}
              >
                {comment.isPinned ? "取消置顶" : "置顶"}
              </button>

              <button
                onClick={() => handleDelete(comment.id)}
                className="px-2 py-1 rounded text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors"
              >
                删除
              </button>
            </div>

            {/* Reply form */}
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                placeholder="回复..."
                value={replyForm[comment.id] || ""}
                onChange={(e) =>
                  setReplyForm((prev) => ({ ...prev, [comment.id]: e.target.value }))
                }
                className="flex-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
              <button
                onClick={() => handleReply(comment.id, comment.contentRel.id)}
                disabled={submitting[comment.id] || !replyForm[comment.id]?.trim()}
                className="px-3 py-1.5 rounded-lg bg-[var(--primary)] text-white text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
              >
                {submitting[comment.id] ? "..." : "回复"}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
