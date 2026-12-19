"use client";

import { useEffect, useState } from "react";

export function LiveCounter({ initialCount }: { initialCount: number }) {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/admin/live");
        const data = await res.json();
        if (data.ok) setCount(data.count);
      } catch {
        // ignore transient failures
      }
    }, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
      <span className="text-sm font-semibold text-slate-900">{count}</span>
      <span className="text-xs text-slate-500">visitors in the last 5 minutes</span>
    </div>
  );
}
