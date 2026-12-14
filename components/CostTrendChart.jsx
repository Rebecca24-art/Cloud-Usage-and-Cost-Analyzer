"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function CostTrendChart({ data }) {
  if (!data?.length) {
    return <div className="h-64 flex items-center justify-center text-muted">No data available</div>;
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="2 2" stroke="#e7dfcb" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: "#78716c", fontSize: 12 }}
            axisLine={{ stroke: "#e7dfcb" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#78716c", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "1px solid #e7dfcb",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
            labelFormatter={(date) => `Date: ${date}`}
            formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, "Cost"]}
          />
          <Line
            type="monotone"
            dataKey="cost"
            stroke="#064e3b" // forest green
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 6, fill: "#064e3b" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}