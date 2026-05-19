"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function MediaDeleteButton({
  id,
  filename,
}: {
  id: string;
  filename: string;
}) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  async function handleDelete() {
    const res = await fetch(`/api/media/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.refresh();
    }
  }

  if (confirming) {
    return (
      <div className="flex gap-1">
        <button
          onClick={handleDelete}
          className="px-1.5 py-0.5 rounded text-xs bg-red-500 text-white"
        >
          确认
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="px-1.5 py-0.5 rounded text-xs bg-[var(--border)]"
        >
          取消
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="px-1.5 py-0.5 rounded text-xs bg-black/50 text-white hover:bg-red-500 transition-colors"
      title="删除"
    >
      ✕
    </button>
  );
}
