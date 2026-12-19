"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function SubscriberRowActions({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleUnsubscribe() {
    setBusy(true);
    await fetch(`/api/admin/subscribers/${id}`, { method: "PATCH" });
    router.refresh();
    setBusy(false);
  }

  async function handleDelete() {
    if (!confirm("Permanently delete this subscriber? This cannot be undone.")) return;
    setBusy(true);
    await fetch(`/api/admin/subscribers/${id}`, { method: "DELETE" });
    router.refresh();
    setBusy(false);
  }

  return (
    <div className="flex items-center gap-2">
      {status === "active" && (
        <button
          onClick={handleUnsubscribe}
          disabled={busy}
          className="text-xs font-semibold text-amber-600 hover:underline disabled:opacity-50"
        >
          Unsubscribe
        </button>
      )}
      <button
        onClick={handleDelete}
        disabled={busy}
        className="text-xs font-semibold text-red-600 hover:underline disabled:opacity-50"
      >
        Delete
      </button>
    </div>
  );
}
