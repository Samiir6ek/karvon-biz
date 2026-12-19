"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export function VisitorsChart({
  data,
}: {
  data: { date: string; visitors: number; pageviews: number }[];
}) {
  if (data.length === 0) {
    return <p className="text-sm text-slate-400">No data for this period yet.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip />
        <Line type="monotone" dataKey="visitors" stroke="#0f766e" strokeWidth={2} dot={false} name="Visitors" />
        <Line type="monotone" dataKey="pageviews" stroke="#d97706" strokeWidth={2} dot={false} name="Pageviews" />
      </LineChart>
    </ResponsiveContainer>
  );
}
