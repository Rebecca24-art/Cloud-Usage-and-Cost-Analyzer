// Single dataset — AWS Cloud Billing (mock Cost Explorer) — in Indian Rupees (₹)
export const billingData = {
  summary: {
    totalCost: 5205420.00,
    previousMonthCost: 4850000.00,
    currency: "₹",
    billingPeriod: "December 2026",
    forecastMonthEnd: 5600000.00,
    activeResources: 1850,
  },
  services: [
    { id: "ec2", name: "Amazon EC2 (Compute)", category: "Compute", cost: 1850000.00, percentage: 35.5, changeFromLastMonth: "+8.4%", metrics: { runningInstances: 320, vCpuHours: "452,100 hrs" }, regions: { "us-east-1": 1000000, "us-west-2": 500000, "eu-central-1": 350000 } },
    { id: "rds", name: "Amazon RDS (Databases)", category: "Database", cost: 950000.00, percentage: 18.2, changeFromLastMonth: "+4.1%", metrics: { activeDatabases: 45, backupStorageGb: "8,200 GB" }, regions: { "us-east-1": 600000, "us-west-2": 250000, "eu-central-1": 100000 } },
    { id: "s3", name: "Amazon S3 (Storage)", category: "Storage", cost: 750000.00, percentage: 14.4, changeFromLastMonth: "-1.5%", metrics: { totalStorageTb: "185 TB", requestsCount: "4.8B req" }, regions: { "us-east-1": 450000, "us-west-2": 200000, "eu-central-1": 100000 } },
    { id: "lambda", name: "AWS Lambda (Serverless)", category: "Compute", cost: 450000.00, percentage: 8.6, changeFromLastMonth: "+15.8%", metrics: { totalInvocations: "42.5B" }, regions: { "us-east-1": 250000, "us-west-2": 150000, "eu-central-1": 50000 } },
    { id: "eks", name: "Amazon EKS (Kubernetes)", category: "Containers", cost: 550000.00, percentage: 10.5, changeFromLastMonth: "+2.2%", metrics: { clusterCount: 8, nodeCount: 96 }, regions: { "us-east-1": 350000, "us-west-2": 200000 } },
    { id: "dynamodb", name: "DynamoDB (NoSQL)", category: "Database", cost: 355420.00, percentage: 6.8, changeFromLastMonth: "+1.2%", metrics: { readCapacity: "50k", writeCapacity: "20k" }, regions: { "us-east-1": 200000, "us-west-2": 155420 } },
    { id: "sagemaker", name: "SageMaker (AI/ML)", category: "AI/ML", cost: 300000.00, percentage: 6.0, changeFromLastMonth: "+22.0%", metrics: { trainingJobs: 12, modelsDeployed: 5 }, regions: { "us-east-1": 300000 } },
  ],
  dailyTrend: [
    { date: "Dec 01", cost: 120000 }, { date: "Dec 02", cost: 125000 }, { date: "Dec 03", cost: 122000 }, { date: "Dec 04", cost: 130000 },
    { date: "Dec 05", cost: 135000 }, { date: "Dec 06", cost: 140000 }, { date: "Dec 07", cost: 145000 }, { date: "Dec 08", cost: 142000 },
    { date: "Dec 09", cost: 150000 }, { date: "Dec 10", cost: 155000 }, { date: "Dec 11", cost: 158000 }, { date: "Dec 12", cost: 160000 },
    { date: "Dec 13", cost: 162000 }, { date: "Dec 14", cost: 165000 }, { date: "Dec 15", cost: 170000 }, { date: "Dec 16", cost: 175000 },
    { date: "Dec 17", cost: 180000 }, { date: "Dec 18", cost: 185000 }, { date: "Dec 19", cost: 190000 }, { date: "Dec 20", cost: 195000 }
  ],
  costAnomalies: [
    { id: "anom-1", service: "AWS Lambda", impact: "₹51,460.00", date: "2026-12-07", description: "Unexpected high-frequency function invocations." },
    { id: "anom-2", service: "Amazon EC2", impact: "₹99,600.00", date: "2026-12-04", description: "Staging cluster test leaked unattached volumes." },
    { id: "anom-3", service: "SageMaker", impact: "₹45,000.00", date: "2026-12-15", description: "Large model training job ran longer than expected." }
  ],
};