"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ContentDeleteButton({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  async function handleDelete() {
    const res = await fetch(`/api/contents/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.refresh();
    }
  }

  if (confirming) {
    return (
      <span className="text-xs">
        <button
          onClick={handleDelete}
          className="text-red-500 hover:underline"
        >
          确认删除
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="text-[var(--muted)] hover:underline ml-2"
        >
          取消
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-xs text-red-400 hover:text-red-500"
    >
      删除
    </button>
  );
}
