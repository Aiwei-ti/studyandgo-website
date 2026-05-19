"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

const contentTypes = [
  { value: "PAGE", label: "页面" },
  { value: "PROJECT", label: "项目/论文" },
  { value: "WIKI_ENTRY", label: "Wiki 条目" },
  { value: "BOOK", label: "书籍" },
  { value: "INTEREST", label: "兴趣" },
  { value: "BLOG", label: "博客" },
];

export default function NewContentPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    slug: "",
    type: "PAGE",
    content: "",
    summary: "",
    tags: "",
    status: "DRAFT",
  });
  const [saving, setSaving] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "title" && !prev.slug
        ? { slug: value.toLowerCase().replace(/[^\w一-鿿]+/g, "-").replace(/^-+|-+$/g, "") }
        : {}),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const tags = form.tags
      ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [];

    const res = await fetch("/api/contents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, tags }),
    });

    if (res.ok) {
      router.push("/admin/contents");
    } else {
      const err = await res.json();
      alert(err.error || "创建失败");
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">新建内容</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-4xl">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">标题 *</label>
            <input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Slug</label>
            <input
              value={form.slug}
              onChange={(e) => update("slug", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] font-mono text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">类型</label>
            <select
              value={form.type}
              onChange={(e) => update("type", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            >
              {contentTypes.map((ct) => (
                <option key={ct.value} value={ct.value}>{ct.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">状态</label>
            <select
              value={form.status}
              onChange={(e) => update("status", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            >
              <option value="DRAFT">草稿</option>
              <option value="PUBLISHED">已发布</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">标签（逗号分隔）</label>
            <input
              value={form.tags}
              onChange={(e) => update("tags", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              placeholder="学术, 政治学, 笔记"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">摘要</label>
          <input
            value={form.summary}
            onChange={(e) => update("summary", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            placeholder="简短描述（用于列表展示）"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">内容（Markdown）</label>
          <div data-color-mode="light">
            <MDEditor
              value={form.content}
              onChange={(val) => update("content", val || "")}
              height={500}
              preview="live"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving || !form.title}
            className="px-6 py-2 rounded-lg bg-[var(--primary)] text-white font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {saving ? "保存中..." : "保存"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/contents")}
            className="px-6 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--primary-light)] transition-colors"
          >
            取消
          </button>
        </div>
      </form>
    </div>
  );
}
