"use client";

import { useState, useEffect } from "react";

interface Comment {
  id: string;
  authorName: string | null;
  content: string;
  isAnonymous: boolean;
  isPinned: boolean;
  createdAt: string;
  replies: Comment[];
}

export default function CommentSection({ contentId }: { contentId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [form, setForm] = useState({
    authorName: "",
    authorEmail: "",
    content: "",
    isAnonymous: true,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/comments?contentId=${contentId}`)
      .then((r) => r.json())
      .then(setComments)
      .catch(() => {});
  }, [contentId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.content.trim()) return;
    setSubmitting(true);

    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contentId,
        content: form.content,
        authorName: form.isAnonymous ? null : form.authorName,
        authorEmail: form.isAnonymous ? null : form.authorEmail,
        isAnonymous: form.isAnonymous,
      }),
    });

    if (res.ok) {
      setForm({ authorName: "", authorEmail: "", content: "", isAnonymous: true });
      const newComment = await res.json();
      setComments((prev) => [{ ...newComment, replies: [] }, ...prev]);
      alert("留言发布成功！");
    } else {
      alert("留言提交失败，请重试");
    }
    setSubmitting(false);
  }

  return (
    <div className="mt-10 pt-8 border-t border-[var(--border)]">
      <h2 className="text-xl font-bold mb-6">留言</h2>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-8 space-y-3">
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 text-sm">
            <input
              type="checkbox"
              checked={form.isAnonymous}
              onChange={(e) => setForm({ ...form, isAnonymous: e.target.checked })}
              className="rounded"
            />
            匿名留言
          </label>
        </div>

        {!form.isAnonymous && (
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="称呼"
              value={form.authorName}
              onChange={(e) => setForm({ ...form, authorName: e.target.value })}
              className="flex-1 px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-sm"
            />
            <input
              type="email"
              placeholder="邮箱（选填）"
              value={form.authorEmail}
              onChange={(e) => setForm({ ...form, authorEmail: e.target.value })}
              className="flex-1 px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-sm"
            />
          </div>
        )}

        <textarea
          placeholder="写下你的留言..."
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-sm resize-none"
        />

        <button
          type="submit"
          disabled={submitting || !form.content.trim()}
          className="px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
        >
          {submitting ? "提交中..." : "发布留言"}
        </button>
      </form>

      {/* Comment List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-[var(--muted)] text-center py-6">
            暂无留言，来写下第一条吧
          </p>
        ) : (
          comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))
        )}
      </div>
    </div>
  );
}

function CommentItem({ comment }: { comment: Comment }) {
  const date = new Date(comment.createdAt).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      className={`p-4 rounded-xl border ${
        comment.isPinned
          ? "border-[var(--primary)] bg-[var(--primary-light)]"
          : "border-[var(--border)] bg-[var(--card)]"
      }`}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <span className="text-sm font-medium">
          {comment.isAnonymous ? "匿名访客" : comment.authorName || "访客"}
        </span>
        {comment.isPinned && (
          <span className="text-xs px-1.5 py-0.5 rounded bg-[var(--primary)] text-white">
            置顶
          </span>
        )}
        <span className="text-xs text-[var(--muted)] ml-auto">{date}</span>
      </div>
      <p className="text-sm whitespace-pre-wrap">{comment.content}</p>

      {/* Replies */}
      {comment.replies.length > 0 && (
        <div className="mt-3 pl-4 border-l-2 border-[var(--border)] space-y-2">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="text-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[var(--primary)]">
                  {reply.authorName || "管理员"} 回复
                </span>
                <span className="text-xs text-[var(--muted)]">
                  {new Date(reply.createdAt).toLocaleDateString("zh-CN")}
                </span>
              </div>
              <p className="text-[var(--muted)]">{reply.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
