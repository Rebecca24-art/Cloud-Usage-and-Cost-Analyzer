"use client";

import { IndianRupee, TrendingUp, AlertTriangle, Server } from "lucide-react";

const ICONS = {
  "indian-rupee": IndianRupee,
  "trending-up": TrendingUp,
  "alert-triangle": AlertTriangle,
  "server": Server,
};

const ICON_STYLE = {
  "indian-rupee": "bg-sand text-forest",
  "trending-up": "bg-emerald-50 text-emerald-700",
  "alert-triangle": "bg-red-50 text-red-600",
  "server": "bg-stone-100 text-stone-500",
};

export function KpiCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon = "indian-rupee",
  prefix = "₹",
  suffix = "",
  subText,
}) {
  const Icon = ICONS[icon] || IndianRupee;
  const iconCls = ICON_STYLE[icon] || "bg-sand text-forest";

  const isUp = changeType === "positive"; // cost increased
  const isDown = changeType === "negative"; // cost decreased
  const changeColor = isUp ? "text-danger" : isDown ? "text-success" : "text-muted";

  const formatValue = (v) =>
    prefix + Number(v).toLocaleString("en-IN", { maximumFractionDigits: 2 }) + suffix;

  return (
    <div className="bg-white border border-sand-border rounded-xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {title}
          </p>
          <p className="mt-1.5 text-[26px] leading-7 font-extrabold text-foreground truncate">
            {formatValue(value)}
          </p>
        </div>
        <div className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center ${iconCls}`}>
          <Icon size={20} strokeWidth={2.2} />
        </div>
      </div>

      {change !== undefined && (
        <p className="mt-2.5 text-[13px] leading-snug">
          <span className={`font-semibold ${changeColor}`}>
            {isUp ? "▲ " : isDown ? "▼ " : ""}{change}
          </span>
          {subText ? (
            <span className="text-muted font-normal"> {subText}</span>
          ) : (
            <span className="text-muted font-normal"> vs Nov 2026 — cost went UP, so this is red (bad)</span>
          )}
        </p>
      )}
      {change === undefined && subText ? (
        <p className="mt-2 text-[13px] text-muted">{subText}</p>
      ) : null}
    </div>
  );
}