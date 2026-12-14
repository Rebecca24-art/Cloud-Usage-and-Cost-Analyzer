# Data Dictionary: AWS Cloud Billing Dashboard

## Overview
This dataset simulates AWS Cost Explorer data for a hypothetical organization running production workloads across multiple AWS services and regions. All data is synthetic but modeled on real AWS billing patterns.

---

## Files Included

| File | Description | Records |
|------|-------------|---------|
| `billing.js` | Primary JavaScript module (used by the app) | 1 object |
| `billing-summary.csv` | Monthly summary metrics | 1 row |
| `billing-services.csv` | Service-level breakdown with regional costs | 5 rows |
| `billing-daily-trend.csv` | Daily cost trend (10 days) | 10 rows |
| `billing-anomalies.csv` | Cost anomaly alerts | 2 rows |
| `billing-extended.csv` | 6-month historical data (Jul–Dec 2026) | 30 rows |

---

## Field Definitions

### Summary Metrics (`billing-summary.csv`)

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `metric` | string | Metric name | `total_cost` |
| `value` | number | Metric value | `48250.75` |
| `unit` | string | Unit of measure | `USD`, `percent`, `count` |

### Service Breakdown (`billing-services.csv`)

| Field | Type | Description | Applicable Services |
|-------|------|-------------|---------------------|
| `service_id` | string | Unique identifier | All |
| `service_name` | string | AWS service display name | All |
| `category` | string | Service category (Compute/Database/Storage/Containers) | All |
| `cost_usd` | number | Monthly cost in USD | All |
| `percentage_of_total` | number | % of total monthly spend | All |
| `mom_change_percent` | string | Month-over-month change with sign | All |
| `running_instances` | integer | EC2 instances running | EC2 |
| `vcpu_hours` | integer | vCPU-hours consumed | EC2 |
| `storage_gb` | integer | EBS storage provisioned (GB) | EC2 |
| `active_databases` | integer | RDS database instances | RDS |
| `backup_storage_gb` | integer | RDS backup storage (GB) | RDS |
| `io_requests` | integer | Storage I/O requests | RDS |
| `total_storage_tb` | number | S3 storage (TB) | S3 |
| `requests_count` | integer | S3 API requests | S3 |
| `data_transfer_out_tb` | number | Data transfer out (TB) | S3 |
| `total_invocations` | integer | Lambda function invocations | Lambda |
| `compute_seconds_gb_s` | integer | Lambda GB-seconds | Lambda |
| `cluster_count` | integer | EKS clusters | EKS |
| `node_count` | integer | EKS worker nodes | EKS |
| `region_us_east_1` | number | Cost in us-east-1 (USD) | All |
| `region_us_west_2` | number | Cost in us-west-2 (USD) | All |
| `region_eu_central_1` | number | Cost in eu-central-1 (USD) | All |

### Daily Trend (`billing-daily-trend.csv`)

| Field | Type | Description |
|-------|------|-------------|
| `date` | date (YYYY-MM-DD) | Calendar date |
| `cost_usd` | number | Daily blended cost |

### Anomalies (`billing-anomalies.csv`)

| Field | Type | Description |
|-------|------|-------------|
| `anomaly_id` | string | Unique anomaly identifier |
| `service` | string | Affected AWS service |
| `impact_usd` | number | Estimated cost impact |
| `date` | date (YYYY-MM-DD) | Detection date |
| `description` | string | Root cause description |
| `severity` | enum | HIGH \| MEDIUM \| LOW |

### Extended Historical (`billing-extended.csv`)

Same fields as `billing-services.csv` plus:
| Field | Type | Description |
|-------|------|-------------|
| `month` | string (YYYY-MM) | Billing month |

---

## Data Generation Notes

- **Time range**: July 2026 – December 2026 (6 months)
- **Services**: 5 core AWS services representing ~95% of typical spend
- **Regions**: 3 primary regions (us-east-1, us-west-2, eu-central-1)
- **Anomalies**: 2 injected anomalies in December 2026
- **Growth trend**: ~3–4% month-over-month organic growth
- **Seasonality**: None modeled (flat baseline)

---

## Usage in Application

```javascript
// Primary import (JavaScript module)
import { billingData } from "@/data/billing";

// CSV parsing (if needed for export/import features)
import * as Papa from "papaparse";
const summary = Papa.parse(summaryCsv, { header: true }).data;
```

---

## Academic Context

This dataset was created for educational purposes to demonstrate:
1. **Full-stack Next.js development** (App Router, Server/Client Components)
2. **Data visualization** (Recharts: line, pie, table)
3. **Real-world cloud cost management patterns**
4. **Component composition and state management**

**Not for production use** — does not reflect actual AWS pricing or organizational data.

---

## Extending the Dataset

To add more realism for faculty review:

```bash
# Add more months
# Add tag-based allocation (cost center, environment, team)
# Add reservation/Savings Plan coverage
# Add currency conversion rates
# Add forecast confidence intervals
```

---

*Generated for Next.js Cloud Billing Dashboard Project — December 2026*