"use client";

import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export const chartColors = {
  jade: "#0e7c5b",
  marigold: "#f4b23e",
  clay: "#d9553b",
  grid: "#dde6df",
  text: "#5b6b63",
};

const axis = { stroke: chartColors.text, fontSize: 12, tickLine: false, axisLine: false };

function shorten(text = "", size = 14) {
  return text.length > size ? text.slice(0, size - 1) + "…" : text;
}

// raised vs goal for each campaign
export function RaisedChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={chartColors.grid} />
        <XAxis dataKey="title" tickFormatter={(t) => shorten(t)} {...axis} />
        <YAxis {...axis} />
        <Tooltip cursor={{ fill: "#f3f5f1" }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="goal" name="Goal" fill={chartColors.grid} radius={[6, 6, 0, 0]} />
        <Bar dataKey="raised" name="Raised" fill={chartColors.jade} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// money in by month
export function RevenueChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartColors.marigold} stopOpacity={0.45} />
            <stop offset="100%" stopColor={chartColors.marigold} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke={chartColors.grid} />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} tickFormatter={(v) => `$${v}`} />
        <Tooltip formatter={(v) => [`$${v}`, "Payments"]} />
        <Area type="monotone" dataKey="amount" stroke={chartColors.marigold} strokeWidth={2.5} fill="url(#revenueFill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// credits raised by category
export function CategoryChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 10, bottom: 0 }}>
        <CartesianGrid horizontal={false} stroke={chartColors.grid} />
        <XAxis type="number" {...axis} />
        <YAxis type="category" dataKey="name" width={90} {...axis} />
        <Tooltip cursor={{ fill: "#f3f5f1" }} formatter={(v) => [v, "Credits raised"]} />
        <Bar dataKey="raised" fill={chartColors.jade} radius={[0, 6, 6, 0]} barSize={16} />
      </BarChart>
    </ResponsiveContainer>
  );
}
