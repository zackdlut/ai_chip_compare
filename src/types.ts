export type ChipId = 'taalas' | 'dmatrix' | 'etched' | 'groq' | 'cerebras';

export interface ChipStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  techDetail: string;
  activeElements: string[];
}

export interface ChipSpec {
  id: ChipId;
  name: string;
  company: string;
  tagline: string;
  corePrinciple: string;
  chineseSummary: string;
  badge: string;
  color: string;
  accentColor: string;
  glowColor: string;
  keyFeature: string;
  memoryArchitecture: string;
  siliconType: string;
  programmingModel: string;
  idealUseCases: string[];
  pros: string[];
  cons: string[];
  specs: {
    label: string;
    value: string;
    unit?: string;
  }[];
  bottleneckEliminated: string;
  steps: ChipStep[];
}

export interface BenchmarkResult {
  chipId: ChipId;
  latencyMs: number;
  tokensPerSec: number;
  memoryBandwidthGBs: number;
  energyPerTokenJoules: number;
  siliconFlexibility: number; // 1-10
  memoryTransferReductionPct: number;
}
