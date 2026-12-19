export type DateRange = {
  from: Date;
  to: Date;
  prevFrom: Date;
  prevTo: Date;
  label: string;
};

const PRESETS = {
  today: 1,
  "7d": 7,
  "30d": 30,
  "90d": 90,
} as const;

export type RangePreset = keyof typeof PRESETS | "custom";

/** Reads ?range=7d|30d|90d|today|custom&from=YYYY-MM-DD&to=YYYY-MM-DD. Defaults to 30d. */
export function resolveDateRange(searchParams: {
  range?: string;
  from?: string;
  to?: string;
}): DateRange {
  const now = new Date();
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);

  if (searchParams.range === "custom" && searchParams.from && searchParams.to) {
    const from = new Date(`${searchParams.from}T00:00:00.000Z`);
    const to = new Date(`${searchParams.to}T23:59:59.999Z`);
    const spanMs = to.getTime() - from.getTime();
    return {
      from,
      to,
      prevFrom: new Date(from.getTime() - spanMs),
      prevTo: new Date(from.getTime() - 1),
      label: `${searchParams.from} – ${searchParams.to}`,
    };
  }

  const preset = (searchParams.range as keyof typeof PRESETS) ?? "30d";
  const days = PRESETS[preset] ?? PRESETS["30d"];

  const from = new Date(endOfToday);
  from.setDate(from.getDate() - (days - 1));
  from.setHours(0, 0, 0, 0);

  const spanMs = endOfToday.getTime() - from.getTime();
  const prevTo = new Date(from.getTime() - 1);
  const prevFrom = new Date(prevTo.getTime() - spanMs);

  const labels: Record<string, string> = {
    today: "Today",
    "7d": "Last 7 days",
    "30d": "Last 30 days",
    "90d": "Last 90 days",
  };

  return { from, to: endOfToday, prevFrom, prevTo, label: labels[preset] ?? "Last 30 days" };
}

export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return current > 0 ? null : 0;
  return ((current - previous) / previous) * 100;
}

export function toDateInputValue(date: Date): string {
  return date.toISOString().slice(0, 10);
}
