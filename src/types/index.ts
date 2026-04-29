// Core company types
export interface CompanyProfile {
  name: string;
  ticker: string;
  exchange: string;
  currentPrice: number;
  marketCap: number;
  enterpriseValue: number;
  nextEarningsDate: string;
  earningsCallTime: string;
  lastUpdated: string;
}

// Scoring types
export interface ScoringWeights {
  bookingsGrowth: number;
  dauGrowth: number;
  engagement: number;
  monetisation: number;
  profitability: number;
  creatorEconomy: number;
  advertising: number;
  safetyRisk: number;
  priceAction: number;
}

export interface ComponentScore {
  value: number;
  trend: 'improving' | 'stable' | 'worsening';
  explanation: string;
  bullishThreshold: number;
  bearishThreshold: number;
  bullInterpretation: string;
  baseInterpretation: string;
  bearInterpretation: string;
  whatNeedsToHappen: string;
}

export interface EarningsSetupScore {
  overall: number;
  band: 'Strong setup' | 'Constructive but needs confirmation' | 'Neutral / mixed' | 'Caution' | 'High risk';
  components: {
    bookingsGrowth: ComponentScore;
    dauGrowth: ComponentScore;
    engagement: ComponentScore;
    monetisation: ComponentScore;
    profitability: ComponentScore;
    creatorEconomy: ComponentScore;
    advertising: ComponentScore;
    safetyRisk: ComponentScore;
    priceAction: ComponentScore;
  };
  lastUpdated: string;
}

// Metric types
export interface Metric {
  id: string;
  category: string;
  name: string;
  whyItMatters: string;
  currentValue: string | number;
  bullishThreshold: string;
  bearishThreshold: string;
  trend: 'improving' | 'stable' | 'worsening' | 'mixed';
  confidence: 'high' | 'medium' | 'low';
  notes: string;
  lastUpdated: string;
}

export interface FinancialMetric extends Metric {
  period: string;
  yearOverYearGrowth?: number;
  consensusEstimate?: number;
  guidance?: number;
}

export interface UserMetric extends Metric {
  region?: string;
  ageCohort?: string;
}

export interface EngagementMetric extends Metric {
  perDauValue?: number;
}

export interface MonetisationMetric extends Metric {
  payerConversion?: number;
}

// Earnings event
export interface EarningsEvent {
  id: string;
  quarter: string;
  year: number;
  earningsDate: string;
  callTime: string;
  revenue?: number;
  revenueConsensus?: number;
  bookings?: number;
  bookingsConsensus?: number;
  bookingsGuidance?: number;
  dau?: number;
  hoursEngaged?: number;
  abpdau?: number;
  monthlyUniquePayers?: number;
  adjustedEbitda?: number;
  operatingCashFlow?: number;
  freeCashFlow?: number;
  netLoss?: number;
  status: 'upcoming' | 'reported' | 'pending';
}

// Insider sales
export interface InsiderSale {
  id: string;
  date: string;
  insiderName: string;
  role: string;
  sharesSold: number;
  valueSold: number;
  priceRange: string;
  is10b5_1: boolean;
  remainingOwnership?: string;
  riskInterpretation: 'Low' | 'Medium' | 'High';
  notes: string;
}

// Catalyst
export interface Catalyst {
  id: string;
  date: string;
  type: 'earnings' | 'product' | 'regulatory' | 'partnership' | 'analyst' | 'platform' | 'safety' | 'financial' | 'other';
  description: string;
  potentialImpact: 'Low' | 'Medium' | 'High';
  direction: 'Bullish' | 'Bearish' | 'Mixed';
  notes: string;
  link?: string;
}

// Risk
export interface Risk {
  id: string;
  category: string;
  severity: 1 | 2 | 3 | 4 | 5;
  trend: 'improving' | 'stable' | 'worsening';
  evidence: string;
  mitigants: string;
  whatWouldChangeMind: string;
}

// Scenario
export interface ScenarioInput {
  actualRevenue?: number;
  consensusRevenue?: number;
  actualBookings?: number;
  consensusBookings?: number;
  managementGuidance?: number;
  actualDau?: number;
  expectedDau?: number;
  actualHoursEngaged?: number;
  expectedHoursEngaged?: number;
  actualAbpdau?: number;
  monthlyUniquePayers?: number;
  averageBookingsPerPayer?: number;
  adjustedEbitda?: number;
  operatingCashFlow?: number;
  freeCashFlow?: number;
  netLoss?: number;
  updatedGuidance?: string;
  safetyCommentaryQuality?: 'strong' | 'adequate' | 'weak' | 'none';
  advertisingCommentaryQuality?: 'strong' | 'adequate' | 'weak' | 'none';
}

export interface ScenarioResult {
  result: 'Bull' | 'Base' | 'Bear';
  bookingsBeat: 'beat' | 'meet' | 'miss' | 'unknown';
  updatedScore: number;
  keyTakeaways: string[];
  whatChanged: string[];
  interpretation: string;
}

// Chart data point
export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

// Dashboard status
export type DashboardStatus = 'Bullish' | 'Neutral' | 'Bearish' | 'Watch closely';

// Manual update payload
export interface ManualUpdatePayload {
  companyProfile?: Partial<CompanyProfile>;
  financialMetrics?: Partial<FinancialMetric>[];
  userMetrics?: Partial<UserMetric>[];
  engagementMetrics?: Partial<EngagementMetric>[];
  monetisationMetrics?: Partial<MonetisationMetric>[];
  profitabilityMetrics?: Partial<Metric>[];
  insiderSales?: Partial<InsiderSale>[];
  catalysts?: Partial<Catalyst>[];
  risks?: Partial<Risk>[];
  notes?: string;
}
