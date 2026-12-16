import type { LessonSection } from "@/content/lessons/schema";

export function LessonSectionBlock({ section }: { section: LessonSection }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-heading text-lg font-bold text-(--color-slate)">
        {section.heading}
      </h2>
      {section.paragraphs && (
        <div className="rounded-2xl border border-(--color-hairline) bg-white p-5">
          {section.paragraphs.map((p, i) => (
            <p
              key={i}
              className={i > 0 ? "mt-3 text-(--color-slate)/80" : "text-(--color-slate)/80"}
            >
              {p}
            </p>
          ))}
        </div>
      )}
      {section.table && (
        <div className="overflow-x-auto rounded-2xl border border-(--color-hairline) bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-(--color-hairline) text-xs uppercase tracking-wide text-(--color-slate)/40">
                {section.table.headers.map((h) => (
                  <th key={h} className="px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, i) => (
                <tr key={i} className="border-b border-(--color-hairline) last:border-0">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={
                        j === 0
                          ? "px-4 py-3 font-semibold text-(--color-slate)"
                          : "px-4 py-3 text-(--color-slate)/70"
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.note && (
        <p className="rounded-xl border border-(--color-amber)/30 bg-(--color-amber)/10 p-4 text-sm text-(--color-slate)/80">
          {section.note}
        </p>
      )}
    </div>
  );
}
