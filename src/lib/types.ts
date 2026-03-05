export interface User {
  id: string;
  email: string;
  age: number;
  riskProfile: string;
  createdAt: Date;
}

export interface Portfolio {
  id: string;
  userId: string;
  name: string;
  totalValue: number;
  lastSyncedAt: Date;
  createdAt: Date;
}

export interface Holding {
  id: string;
  portfolioId: string;
  ticker: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  lastUpdated: Date;
  sector: string;
}

export interface HistoricalCrash {
  id: string;
  name: string;
  startDate: Date;
  bottomDate: Date;
  recoveryDate: Date;
  maxDrawdown: number;
  indexData: unknown;
}

export interface RecoveryCalculation {
  id: string;
  portfolioId: string;
  crashId: string;
  breakevenDate: Date;
  daysToRecover: number;
  maxDrawdown: number;
  calculatedAt: Date;
}

export interface SimulationResult {
  id: string;
  portfolioId: string;
  scenarioType: string;
  sellPercentage: number;
  realizedLoss: number;
  opportunityCost: number;
  createdAt: Date;
}

export interface AlertConfig {
  id: string;
  userId: string;
  volatilityThreshold: number;
  vixThreshold: number;
  notificationPrefs: unknown;
  isActive: boolean;
}

export interface SpousalReport {
  id: string;
  portfolioId: string;
  reportUrl: string;
  expiresAt: Date;
  generatedAt: Date;
  tone: string;
}