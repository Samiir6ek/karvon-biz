export function SubscriberFilters({
  q,
  status,
  source,
}: {
  q?: string;
  status?: string;
  source?: string;
}) {
  return (
    <form className="flex flex-wrap items-center gap-2" method="GET">
      <input
        type="text"
        name="q"
        defaultValue={q}
        placeholder="Search email or name..."
        className="rounded-full border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-slate-500"
      />
      <select
        name="status"
        defaultValue={status ?? ""}
        className="rounded-full border border-slate-300 px-3 py-1.5 text-sm"
      >
        <option value="">All statuses</option>
        <option value="active">Active</option>
        <option value="unsubscribed">Unsubscribed</option>
      </select>
      <select
        name="source"
        defaultValue={source ?? ""}
        className="rounded-full border border-slate-300 px-3 py-1.5 text-sm"
      >
        <option value="">All sources</option>
        <option value="footer">Footer</option>
        <option value="lesson">Lesson</option>
        <option value="videos">Videos</option>
      </select>
      <button
        type="submit"
        className="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white"
      >
        Filter
      </button>
    </form>
  );
}
