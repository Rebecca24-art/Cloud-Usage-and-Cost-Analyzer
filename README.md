# Cloud Billing Dashboard — Next.js Project

A full-stack cloud cost management dashboard built with **Next.js 14 (App Router)**, **React 18**, **Recharts**, and **Lucide Icons**. Demonstrates modern React patterns including Server Components, Client Components, file-system routing, and data visualization.

---

## 🎯 Project Purpose

This project was built to **learn Next.js from the ground up** — specifically:
- Understanding the difference between React (client-only) and Next.js (full-stack)
- Mastering the App Router architecture (Server Components by default)
- Building interactive dashboards with real-world data patterns
- Learning component composition, state management, and routing

---

## 📊 Dataset

The project includes a **complete AWS Cost Explorer simulation** with multiple formats:

### Data Files (`/data`)

| File | Format | Purpose |
|------|--------|---------|
| `billing.js` | ES Module | Primary data source for the application |
| `billing-summary.csv` | CSV | Monthly KPI summary |
| `billing-services.csv` | CSV | Service-level breakdown with regional costs |
| `billing-daily-trend.csv` | CSV | 10-day daily cost trend |
| `billing-anomalies.csv` | CSV | Cost anomaly alerts |
| `billing-extended.csv` | CSV | 6-month historical data (Jul–Dec 2026) |
| `DATA_DICTIONARY.md` | Markdown | Complete field definitions and usage notes |

### Dataset Scope

- **Services**: EC2, RDS, S3, Lambda, EKS (5 core AWS services)
- **Regions**: us-east-1, us-west-2, eu-central-1
- **Time Range**: 6 months historical + 10-day daily granularity
- **Metrics**: Cost, usage units, resource counts, regional breakdown
- **Anomalies**: 2 realistic cost anomalies with root causes

> **Note**: All data is synthetic but modeled on real AWS billing patterns. See `DATA_DICTIONARY.md` for complete field definitions.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Run production server |

---

## 🏗️ Architecture

```
app/
├── layout.jsx          # Root layout (Server Component)
├── page.jsx            # Dashboard page (Server Component)
└── globals.css         # Global styles

components/
├── KpiCard.jsx         # Metric cards (Client Component)
├── CostTrendChart.jsx  # Line chart (Client Component)
├── ServiceBreakdown.jsx # Pie chart (Client Component)
├── ServiceTable.jsx    # Expandable table (Client Component)
└── AnomalyAlert.jsx    # Alert banner (Client Component)

data/
├── billing.js          # Main data export
├── *.csv               # CSV exports for analysis
└── DATA_DICTIONARY.md  # Data documentation
```

### Key Next.js Concepts Demonstrated

| Concept | Implementation |
|---------|----------------|
| **Server Components** | `app/page.jsx` imports data directly, no API call needed |
| **Client Components** | `"use client"` directive for interactivity (charts, state) |
| **File-system Routing** | `app/page.jsx` → `/`, ready for `app/billing/[id]/page.jsx` |
| **Data Fetching** | Direct import in Server Component (replace with DB/API later) |
| **Component Composition** | Dashboard composes 5 specialized child components |
| **Path Aliases** | `@/data/billing`, `@/components/*` via `jsconfig.json` |

---

## 📈 Features

1. **KPI Dashboard** — Total spend, forecast, active resources, anomaly count
2. **Daily Cost Trend** — Interactive line chart (Recharts)
3. **Service Breakdown** — Pie chart with cost distribution
4. **Expandable Service Table** — Regional costs, metrics, AWS Console links
5. **Anomaly Detection Alert** — Color-coded severity, root cause descriptions
6. **Responsive Design** — Mobile-first, works on all screen sizes

---

## 🎓 Learning Outcomes

After studying this project, you will understand:

- [ ] **Next.js vs React** — Why Next.js is a full-stack framework
- [ ] **App Router** — File-based routing, layouts, page conventions
- [ ] **Server Components** — Default rendering, data fetching, zero bundle cost
- [ ] **Client Components** — `"use client"`, hooks, browser APIs
- [ ] **Component Composition** — Props, children, specialization
- [ ] **State Management** — `useState` in Client Components only
- [ ] **Data Visualization** — Recharts integration patterns
- [ ] **Path Aliases** — Clean imports with `jsconfig.json`

---

## 🔮 Extending the Project

### For Faculty Submission Enhancements

| Feature | Files to Modify | Learning Value |
|---------|-----------------|----------------|
| **Service Detail Page** | `app/billing/[serviceId]/page.jsx` | Dynamic routes, params |
| **Date Range Picker** | `components/DateRangePicker.jsx` | `useSearchParams`, URL state |
| **CSV Export** | `app/api/export/route.js` | Server Actions, streaming |
| **Multi-month Comparison** | `app/compare/page.jsx` | Parallel data fetching |
| **Tag-based Filtering** | `components/ServiceFilter.jsx` | Complex state, derived data |

### Real AWS Integration

```bash
npm install @aws-sdk/client-cost-explorer
```

Replace `data/billing.js` with `lib/aws-cost-explorer.js`:
```javascript
// lib/aws-cost-explorer.js (Server-side only)
import { CostExplorerClient, GetCostAndUsageCommand } from "@aws-sdk/client-cost-explorer";

export async function getBillingData() {
  const client = new CostExplorerClient({ region: "us-east-1" });
  const command = new GetCostAndUsageCommand({ /* params */ });
  return client.send(command);
}
```

---

## 📚 References

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [React Server Components](https://react.dev/learn/server-components)
- [Recharts Documentation](https://recharts.org/)
- [AWS Cost Explorer API](https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/Welcome.html)

---

## 📄 License

Educational project — MIT License

---

*Built as a Next.js learning project • December 2026*