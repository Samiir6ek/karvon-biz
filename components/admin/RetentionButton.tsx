"use client";

import { useState } from "react";

export function RetentionButton() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [deleted, setDeleted] = useState<number | null>(null);

  async function handleClick() {
    if (!confirm("Permanently delete raw events older than 13 months?")) return;
    setStatus("loading");
    const res = await fetch("/api/admin/retention", { method: "POST" });
    const data = await res.json();
    setDeleted(data.deleted ?? 0);
    setStatus("done");
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleClick}
        disabled={status === "loading"}
        className="rounded-md border border-red-300 px-4 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
      >
        {status === "loading" ? "Deleting..." : "Delete events older than 13 months"}
      </button>
      {status === "done" && (
        <span className="text-xs text-slate-500">Deleted {deleted} events.</span>
      )}
    </div>
  );
}
