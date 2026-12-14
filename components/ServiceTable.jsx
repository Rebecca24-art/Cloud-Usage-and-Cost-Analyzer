"use client";

import { ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import React from "react";

export function ServiceTable({ services }) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  return (
    <div className="bg-white border border-sand-border rounded-xl shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-sand-border bg-sand-dark">
        <h2 className="text-lg font-bold text-foreground tracking-tight">Service Details</h2>
      </div>

      <div className="overflow-x-auto">
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
          <thead style={{ backgroundColor: "#f5f0e1", borderBottom: "1px solid #e7dfcb" }}>
            <tr>
              <th style={{ padding: "0.75rem 1rem", textAlign: "left", fontWeight: "600", color: "#78716c", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>SERVICE</th>
              <th style={{ padding: "0.75rem 1rem", textAlign: "right", fontWeight: "600", color: "#78716c", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>COST THIS MONTH</th>
              <th style={{ padding: "0.75rem 1rem", textAlign: "right", fontWeight: "600", color: "#78716c", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>% OF TOTAL</th>
              <th style={{ padding: "0.75rem 1rem", textAlign: "right", fontWeight: "600", color: "#78716c", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>CHANGE VS LAST MONTH</th>
              <th style={{ padding: "0.75rem 1rem", textAlign: "center", fontWeight: "600", color: "#78716c", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em", width: "48px" }}></th>
            </tr>
          </thead>
          <tbody style={{ fontSize: "0.875rem" }}>
            {services.map((service) => {
              const isExpanded = expandedId === service.id;
              const changeIsPositive = service.changeFromLastMonth.startsWith("+");
              const changeColor = changeIsPositive ? "#dc2626" : "#059669"; // cost up = red, cost down = green

              return (
                <React.Fragment key={service.id}>
                  <tr
                    style={{
                      borderBottom: "1px solid #f5f0e1",
                      ":hover": { backgroundColor: "#faf7ef" },
                      cursor: "pointer",
                    }}
                    onClick={() => toggleExpand(service.id)}
                  >
                    <td style={{ padding: "1rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span style={{ fontSize: "1.15rem", color: "#78716c" }}>☁</span>
                        <div>
                          <p style={{ margin: 0, fontWeight: "600", color: "#1c1917", fontSize: "0.925rem" }}>{service.name.split("(")[0].trim()}</p>
                          <p style={{ margin: 0, fontSize: "0.75rem", color: "#78716c", textTransform: "capitalize" }}>{service.category}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "1rem", textAlign: "right", fontFamily: "monospace", fontWeight: "500", color: "#1c1917" }}>
                      ₹{service.cost.toLocaleString("en-IN")}
                    </td>
                    <td style={{ padding: "1rem", textAlign: "right", color: "#78716c" }}>{service.percentage}%</td>
                    <td style={{ padding: "1rem", textAlign: "right", fontWeight: "500", color: changeColor }}>{service.changeFromLastMonth}</td>
                    <td style={{ padding: "1rem", textAlign: "center" }}>
                      <ChevronDown
                        size={16}
                        style={{ margin: "0 auto", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", color: "#a6adbb" }}
                      />
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr style={{ backgroundColor: "#faf7ef" }}>
                      <td colSpan={5} style={{ padding: "0 1rem 1rem 1rem" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", paddingTop: "1rem", borderTop: "1px solid #e7dfcb" }}>
                          <div>
                            <p style={{ margin: 0, fontSize: "0.72rem", fontWeight: "600", color: "#78716c", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>Key Metrics</p>
                            {Object.entries(service.metrics).map(([key, value]) => (
                              <div key={key} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem", fontSize: "0.875rem" }}>
                                <span style={{ color: "#78716c", textTransform: "capitalize" }}>{key.replace(/([A-Z])/g, " $1").trim()}</span>
                                <span style={{ color: "#1c1917", fontWeight: "500" }}>{value}</span>
                              </div>
                            ))}
                          </div>
                          <div>
                            <p style={{ margin: 0, fontSize: "0.72rem", fontWeight: "600", color: "#78716c", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>Regional Breakdown</p>
                            {Object.entries(service.regions).map(([region, cost]) => (
                              <div key={region} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem", fontSize: "0.875rem" }}>
                                <span style={{ color: "#78716c", textTransform: "uppercase" }}>{region}</span>
                                <span style={{ color: "#1c1917", fontWeight: "500" }}>₹{cost.toLocaleString("en-IN")}</span>
                              </div>
                            ))}
                          </div>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
                            <a
                              href={`https://console.aws.amazon.com/costmanagement/home#/custom?service=${service.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.25rem",
                                fontSize: "0.875rem",
                                color: "#065f46",
                                fontWeight: "500",
                                textDecoration: "none",
                                transition: "color 0.2s",
                              }}
                            >
                              View in AWS Console
                              <ExternalLink size={14} />
                            </a>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}