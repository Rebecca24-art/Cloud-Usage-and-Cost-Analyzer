"use client";

import { AlertCircle, ChevronRight } from "lucide-react";

export function AnomalyAlert({ anomalies }) {
  if (!anomalies?.length) return null;

  const totalImpact = anomalies
    .map((a) => parseFloat(a.impact.replace(/[^0-9.-]/g, "")))
    .reduce((sum, val) => sum + val, 0);

  return (
    <div
      style={{
        backgroundColor: "#fef3c7",
        border: "1px solid #fcd34d",
        borderRadius: "12px",
        padding: "1.25rem",
        marginBottom: "1.5rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
        <div style={{ color: "#92400e", paddingTop: "2px" }}>
          <AlertCircle size={20} strokeWidth={2.5} />
        </div>
        <div>
          <h3 style={{ fontSize: "1rem", fontWeight: "700", color: "#92400e", margin: 0 }}>
            Cost Anomalies Detected
          </h3>
          <p style={{ fontSize: "0.9rem", color: "#78350f", marginTop: "0.25rem", marginBottom: 0 }}>
            {anomalies.length} unusual spending pattern{anomalies.length > 1 ? "s" : ""} identified this month.
            {" Total impact: "}
            <strong style={{ color: "#92400e" }}>
              +₹{totalImpact.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </strong>
          </p>
        </div>
      </div>

      <div style={{ marginTop: "1rem", display: "grid", gap: "0.75rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {anomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            style={{
              background: "white",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid rgba(245, 158, 11, 0.2)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ fontWeight: "700", fontSize: "0.85rem", color: "#1c1917" }}>{anomaly.service}</span>
                <span style={{ background: "#fef3c7", color: "#92400e", fontSize: "0.75rem", fontWeight: "700", padding: "0.15rem 0.5rem", borderRadius: "99px" }}>
                  {anomaly.impact}
                </span>
                <span style={{ color: "#78716c", fontSize: "0.75rem" }}>{anomaly.date}</span>
              </div>
              <p style={{ fontSize: "0.8rem", color: "#78716c", margin: "0.5rem 0 0 0" }}>{anomaly.description}</p>
            </div>
            <ChevronRight size={18} style={{ color: "#e7dfcb" }} />
          </div>
        ))}
      </div>
    </div>
  );
}