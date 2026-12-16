export function Pill({
  children,
  tone = "teal",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "teal" | "amber" | "slate" | "hero";
  className?: string;
}) {
  const tones: Record<string, string> = {
    teal: "bg-(--color-teal)/10 text-(--color-teal)",
    amber: "bg-(--color-amber)/10 text-(--color-amber)",
    slate: "bg-(--color-slate)/8 text-(--color-slate)/70",
    hero: "bg-[#F3E8D2] text-[#9A5B13]",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
