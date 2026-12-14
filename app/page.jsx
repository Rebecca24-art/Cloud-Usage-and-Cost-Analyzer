import { billingData } from "@/data/billing";
import { ServiceBreakdown } from "@/components/ServiceBreakdown";
import { ServiceTable } from "@/components/ServiceTable";
import { AnomalyAlert } from "@/components/AnomalyAlert";

export default function Dashboard() {
  const { services, costAnomalies } = billingData;

  return (
    <div style={{ backgroundColor: "#faf7ef", minHeight: "100vh", paddingBottom: "3rem" }}>
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1rem" }}>
        {costAnomalies.length > 0 && <AnomalyAlert anomalies={costAnomalies} />}

        <div style={{ background: "#ffffff", border: "1px solid #e7dfcb", borderRadius: "12px", padding: "2rem", marginBottom: "2rem", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: "700", marginBottom: "1.5rem", color: "#1c1917" }}>Cost Distribution by Service</h2>
          <ServiceBreakdown services={services} />
        </div>

        <ServiceTable services={services} />

        <footer style={{ marginTop: "3rem", textAlign: "center", color: "#78716c", fontSize: "0.8rem", borderTop: "1px solid #e7dfcb", paddingTop: "1.5rem" }}>
          Data source: AWS Cost Explorer API (Mock Data converted @ ₹83/USD) · Built with Next.js 14 &amp; Tailwind CSS
        </footer>
      </main>
    </div>
  );
}