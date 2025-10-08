export interface PrivateOffer {
  id: string;
  name: string;
  buyerAccount: string;
  product: string;
  status: "draft" | "pending" | "accepted" | "expired" | "rejected";
  value: number;
  expiryDate: string;
  createdAt: string;
  marketplace: "aws" | "azure";
  // AWS specific
  awsAccountId?: string;
  // Azure specific
  tenantId?: string;
  subscriptionId?: string;
  isMultiparty?: boolean; // MPO feature
  channelPartner?: string;
}

export interface ACEDeal {
  id: string;
  opportunityName: string;
  accountName: string;
  stage: string;
  aceStage: string;
  value: number;
  closeDate: string;
  procurementMethod: string;
  marketplaceStatus: string;
  marketplace: "aws" | "azure";
  // AWS specific - ACE Program
  aceOpportunityId?: string;
  awsAccountId?: string;
  // Azure specific - Co-sell
  cosellOpportunityId?: string;
  partnerCenterReferralId?: string;
}

export interface Entitlement {
  id: string;
  customerAccount: string;
  productCode: string;
  dimension: string;
  quantity: number;
  expirationDate: string;
  status: "active" | "expired" | "pending";
  marketplace: "aws" | "azure";
}

export interface UsageEvent {
  id: string;
  productCode: string;
  dimension: string;
  quantity: number;
  timestamp: string;
  status: "success" | "pending" | "failed";
  customerAccount: string;
  marketplace: "aws" | "azure";
}

export interface Renewal {
  id: string;
  customerName: string;
  productName: string;
  currentValue: number;
  expirationDate: string;
  status: "upcoming" | "at-risk" | "completed";
  daysUntilExpiry: number;
  marketplace: "aws" | "azure";
}

export const mockOffers: PrivateOffer[] = [
  {
    id: "OFF-AWS-001",
    name: "Enterprise SaaS - Annual",
    buyerAccount: "123456789012",
    product: "prod-abc123",
    status: "accepted",
    value: 125000,
    expiryDate: "2024-12-31",
    createdAt: "2024-01-15",
    marketplace: "aws",
    awsAccountId: "123456789012",
  },
  {
    id: "OFF-AWS-002",
    name: "Professional Plan - Quarterly",
    buyerAccount: "987654321098",
    product: "prod-xyz789",
    status: "pending",
    value: 45000,
    expiryDate: "2024-11-15",
    createdAt: "2024-02-01",
    marketplace: "aws",
    awsAccountId: "987654321098",
  },
  {
    id: "OFF-AWS-003",
    name: "Starter Package - Monthly",
    buyerAccount: "456789012345",
    product: "prod-def456",
    status: "draft",
    value: 8500,
    expiryDate: "2024-10-30",
    createdAt: "2024-02-10",
    marketplace: "aws",
    awsAccountId: "456789012345",
  },
  {
    id: "MPO-AZURE-001",
    name: "Azure Enterprise - Annual Contract",
    buyerAccount: "contoso-corp",
    product: "azure-prod-001",
    status: "accepted",
    value: 195000,
    expiryDate: "2024-12-31",
    createdAt: "2024-01-20",
    marketplace: "azure",
    tenantId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    subscriptionId: "12345678-1234-1234-1234-123456789012",
    isMultiparty: true,
    channelPartner: "Acme Solutions Inc",
  },
  {
    id: "MPO-AZURE-002",
    name: "Azure Professional - Quarterly",
    buyerAccount: "fabrikam-inc",
    product: "azure-prod-002",
    status: "pending",
    value: 67000,
    expiryDate: "2024-11-20",
    createdAt: "2024-02-05",
    marketplace: "azure",
    tenantId: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    subscriptionId: "23456789-2345-2345-2345-234567890123",
    isMultiparty: false,
  },
  {
    id: "MPO-AZURE-003",
    name: "Azure Starter - Monthly",
    buyerAccount: "northwind-traders",
    product: "azure-prod-003",
    status: "draft",
    value: 12500,
    expiryDate: "2024-10-25",
    createdAt: "2024-02-15",
    marketplace: "azure",
    tenantId: "c3d4e5f6-a7b8-9012-cdef-123456789012",
    subscriptionId: "34567890-3456-3456-3456-345678901234",
    isMultiparty: true,
    channelPartner: "TechPartner Solutions",
  },
];

export const mockDeals: ACEDeal[] = [
  {
    id: "ACE-AWS-001",
    opportunityName: "Global Retail Corp - Platform Migration",
    accountName: "Global Retail Corp",
    stage: "Proposal/Price Quote",
    aceStage: "Co-sell Accepted",
    value: 450000,
    closeDate: "2024-11-30",
    procurementMethod: "AWS Marketplace",
    marketplaceStatus: "Offer Created",
    marketplace: "aws",
    aceOpportunityId: "ACE-OP-12345",
    awsAccountId: "123456789012",
  },
  {
    id: "ACE-AWS-002",
    opportunityName: "FinTech Solutions - Cloud Infrastructure",
    accountName: "FinTech Solutions Inc",
    stage: "Negotiation/Review",
    aceStage: "In Progress",
    value: 320000,
    closeDate: "2024-12-15",
    procurementMethod: "AWS Marketplace",
    marketplaceStatus: "Pending",
    marketplace: "aws",
    aceOpportunityId: "ACE-OP-12346",
    awsAccountId: "987654321098",
  },
  {
    id: "COSELL-AZ-001",
    opportunityName: "Healthcare Systems - Azure Migration",
    accountName: "Healthcare Systems Ltd",
    stage: "Discovery/Qualification",
    aceStage: "Co-sell Submitted",
    value: 385000,
    closeDate: "2025-01-20",
    procurementMethod: "Azure Marketplace",
    marketplaceStatus: "Not Started",
    marketplace: "azure",
    cosellOpportunityId: "COSELL-123456",
    partnerCenterReferralId: "REF-AZ-78901",
  },
  {
    id: "COSELL-AZ-002",
    opportunityName: "Manufacturing Co - Azure AI Suite",
    accountName: "Manufacturing Co",
    stage: "Closed Won",
    aceStage: "Co-sell Won",
    value: 620000,
    closeDate: "2024-09-30",
    procurementMethod: "Azure Marketplace",
    marketplaceStatus: "Completed",
    marketplace: "azure",
    cosellOpportunityId: "COSELL-123457",
    partnerCenterReferralId: "REF-AZ-78902",
  },
];

export const mockEntitlements: Entitlement[] = [
  {
    id: "ENT-AWS-001",
    customerAccount: "123456789012",
    productCode: "prod-abc123",
    dimension: "Users",
    quantity: 500,
    expirationDate: "2024-12-31",
    status: "active",
    marketplace: "aws",
  },
  {
    id: "ENT-AWS-002",
    customerAccount: "987654321098",
    productCode: "prod-xyz789",
    dimension: "API Calls",
    quantity: 1000000,
    expirationDate: "2024-11-15",
    status: "active",
    marketplace: "aws",
  },
  {
    id: "ENT-AWS-003",
    customerAccount: "456789012345",
    productCode: "prod-def456",
    dimension: "Compute Hours",
    quantity: 10000,
    expirationDate: "2024-10-30",
    status: "pending",
    marketplace: "aws",
  },
  {
    id: "ENT-AZURE-001",
    customerAccount: "AZ-123456789",
    productCode: "azure-prod-001",
    dimension: "Users",
    quantity: 750,
    expirationDate: "2024-12-31",
    status: "active",
    marketplace: "azure",
  },
  {
    id: "ENT-AZURE-002",
    customerAccount: "AZ-987654321",
    productCode: "azure-prod-002",
    dimension: "API Calls",
    quantity: 1500000,
    expirationDate: "2024-11-20",
    status: "active",
    marketplace: "azure",
  },
];

export const mockUsageEvents: UsageEvent[] = [
  {
    id: "USE-AWS-001",
    productCode: "prod-abc123",
    dimension: "Users",
    quantity: 450,
    timestamp: "2024-09-29T14:30:00Z",
    status: "success",
    customerAccount: "123456789012",
    marketplace: "aws",
  },
  {
    id: "USE-AWS-002",
    productCode: "prod-xyz789",
    dimension: "API Calls",
    quantity: 875000,
    timestamp: "2024-09-29T13:15:00Z",
    status: "success",
    customerAccount: "987654321098",
    marketplace: "aws",
  },
  {
    id: "USE-AWS-003",
    productCode: "prod-def456",
    dimension: "Compute Hours",
    quantity: 8500,
    timestamp: "2024-09-29T11:45:00Z",
    status: "success",
    customerAccount: "456789012345",
    marketplace: "aws",
  },
  {
    id: "USE-AZURE-001",
    productCode: "azure-prod-001",
    dimension: "Users",
    quantity: 680,
    timestamp: "2024-09-29T14:20:00Z",
    status: "success",
    customerAccount: "AZ-123456789",
    marketplace: "azure",
  },
  {
    id: "USE-AZURE-002",
    productCode: "azure-prod-002",
    dimension: "API Calls",
    quantity: 1250000,
    timestamp: "2024-09-29T13:00:00Z",
    status: "pending",
    customerAccount: "AZ-987654321",
    marketplace: "azure",
  },
];

export const mockRenewals: Renewal[] = [
  {
    id: "REN-AWS-001",
    customerName: "Global Retail Corp",
    productName: "Enterprise SaaS Platform",
    currentValue: 125000,
    expirationDate: "2024-12-31",
    status: "upcoming",
    daysUntilExpiry: 93,
    marketplace: "aws",
  },
  {
    id: "REN-AWS-002",
    customerName: "FinTech Solutions Inc",
    productName: "Professional Analytics Suite",
    currentValue: 45000,
    expirationDate: "2024-11-15",
    status: "upcoming",
    daysUntilExpiry: 47,
    marketplace: "aws",
  },
  {
    id: "REN-AWS-003",
    customerName: "Tech Startup Labs",
    productName: "Growth Platform",
    currentValue: 18500,
    expirationDate: "2024-10-15",
    status: "at-risk",
    daysUntilExpiry: 16,
    marketplace: "aws",
  },
  {
    id: "REN-AZURE-001",
    customerName: "Healthcare Systems Ltd",
    productName: "Azure Data Integration Platform",
    currentValue: 185000,
    expirationDate: "2024-12-31",
    status: "upcoming",
    daysUntilExpiry: 93,
    marketplace: "azure",
  },
  {
    id: "REN-AZURE-002",
    customerName: "Manufacturing Co",
    productName: "Azure AI Integration Suite",
    currentValue: 275000,
    expirationDate: "2025-03-31",
    status: "upcoming",
    daysUntilExpiry: 183,
    marketplace: "azure",
  },
];
