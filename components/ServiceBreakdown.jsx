"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const SERVICE_COLORS = {
  ec2: "#064e3b", // forest dark
  rds: "#0f766e", // teal
  s3: "#d97706", // amber
  lambda: "#be185d", // pink / magenta
  eks: "#1d4ed8", // blue
};

export function ServiceBreakdown({ services }) {
  if (!services?.length) {
    return <div className="h-64 flex items-center justify-center text-muted">No data available</div>;
  }

  const chartData = services.map((s) => ({
    name: s.name.split("(")[0].trim(),
    value: s.cost,
    id: s.id,
  }));

  const COLORS = [
    SERVICE_COLORS.ec2,
    SERVICE_COLORS.rds,
    SERVICE_COLORS.s3,
    SERVICE_COLORS.lambda,
    SERVICE_COLORS.eks,
  ];
  const total = services.reduce((sum, s) => sum + s.cost, 0);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[190px] w-full max-w-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={88}
              paddingAngle={2}
              cornerRadius={4}
              dataKey="value"
              nameKey="name"
              label={false}
              stroke="#faf7ef"
              strokeWidth={2}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${entry.id}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e7dfcb",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              formatter={(value, name) => [`₹${value.toLocaleString("en-IN")}`, name]}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
          <span className="text-[11px] font-medium text-muted">Total spend</span>
          <span className="text-lg font-bold text-foreground leading-tight">
            ₹{(total / 100000).toFixed(1)}L
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-2 mt-5 w-full max-w-sm text-[13px]">
        {chartData.map((entry, index) => {
          const percent = ((entry.value / total) * 100).toFixed(0);
          return (
            <div key={entry.id} className="flex items-center gap-2 min-w-0">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-muted truncate flex-1">{entry.name}</span>
              <span className="font-bold text-foreground text-xs">{percent}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}