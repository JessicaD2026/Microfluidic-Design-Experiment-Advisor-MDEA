export type AppTab = 
  | "builder"
  | "finder"
  | "designer"
  | "fluidics"
  | "models"
  | "biology"
  | "pumps"
  | "protocol"
  | "evidence"
  | "literature"
  | "reverse"
  | "copilot";

export interface AIChatMessage {
  id: string;
  sender: "user" | "ai" | "system";
  text: string;
  timestamp: Date | string;
}

export type PurposeCategory =
  | "cultivo celular"
  | "co-cultura"
  | "modelo de barreira"
  | "formação de gradiente"
  | "migração/invasão"
  | "angiogênese"
  | "toxicidade"
  | "triagem de ativos"
  | "triagem de nanossistemas"
  | "farmacocinética"
  | "microtumores"
  | "organoides"
  | "mini-órgãos"
  | "tumor-on-a-chip"
  | "gut-on-a-chip"
  | "liver-on-a-chip"
  | "lung-on-a-chip"
  | "bone-on-a-chip"
  | "skin-on-a-chip"
  | "BBB-on-a-chip"
  | "multi-organ-on-a-chip";

export type BioModel2D =
  | "monocamada"
  | "cultura em canal"
  | "cultura sobre membrana"
  | "interface líquido-líquido"
  | "interface ar-líquido";

export type BioModel3D =
  | "esferoide"
  | "organoide"
  | "hidrogel"
  | "scaffold"
  | "matriz extracelular"
  | "tecido reconstruído"
  | "explante"
  | "biópsia"
  | "microtumor derivado de paciente";

export type CellPopulations = 1 | 2 | 3 | 4;

export type ChipMaterial = "PDMS" | "COC" | "COP" | "PMMA" | "Glass" | "Silicon";

export type PumpType = 
  | "syringe" 
  | "peristaltic" 
  | "pressure" 
  | "gravity" 
  | "rocker" 
  | "osmotic" 
  | "micropump";

export type EvidenceLevel = "high" | "intermediate" | "experimental" | "simulation";

export interface DeviceArchitecture {
  id: string;
  name: string;
  code: string;
  subtitle: string;
  description: string;
  category: string;
  asciiDiagram: string;
  iconName: string;
  recommendedFor: string[];
  advantages: string[];
  limitations: string[];
  defaultDimensions: {
    numChambers: number;
    chamberDiameterMm: number;
    chamberHeightUm: number;
    channelWidthUm: number;
    channelHeightUm: number;
    channelLengthMm: number;
    membranePoreSizeUm?: number;
    inletCount: number;
    outletCount: number;
  };
  recommendedPump: PumpType;
  typicalFlowRateUlMin: number;
  typicalShearStressDyne: number;
  evidenceStudiesCount: number;
  tags: string[];
}

export interface ExperimentState {
  title: string;
  descriptionPrompt: string;
  purpose: PurposeCategory;
  dimensionType: "2D" | "3D";
  model2D?: BioModel2D;
  model3D?: BioModel3D;
  cellPopulations: CellPopulations;
  cellTypes?: string[];
  selectedArchitectureId: string;
  
  // Perfusion & Fluidic Specs
  durationHours: number;
  perfusionRegime: "continuous" | "intermittent" | "recirculating" | "static_transient";
  recirculation?: boolean;
  targetShearStressDyne: number;
  flowRateUlMin: number;
  fluidViscosityCP: number; // mPa.s (water = 1.0, media+FBS = 0.85-1.05, blood = 3.5)
  fluidDensityGcm3: number; // g/cm³ (approx 1.0)
  
  // Physical Geometry Specs
  chipMaterial: ChipMaterial;
  numChambers: number;
  chamberDiameterMm: number;
  chamberHeightUm: number;
  channelWidthUm: number;
  channelHeightUm: number;
  channelLengthMm: number;
  membranePoreSizeUm: number;
  
  // Pump & Hardware
  pumpType: PumpType;
  tubingMaterial?: "PTFE" | "Tygon" | "Silicone" | "FEP" | string;
  tubingInnerDiamMm?: number;
  tubingLengthCm?: number;
  bubbleTrap?: boolean;
  
  // Biological & Endpoints
  treatmentType: "nanossistemas" | "fármacos" | "anticorpos" | "toxinas" | "nenhum";
  treatmentDetails?: string;
  endpoints: string[];
  
  // Computed & Protocol
  timelineSteps?: TimelineStep[];
  notes?: string;
}

export interface TimelineStep {
  id: string;
  dayLabel: string;
  phase: "prep" | "coating" | "seeding" | "stabilization" | "perfusion" | "treatment" | "endpoint";
  title: string;
  description: string;
  durationHours: number;
  reagents: string[];
  criticalTips: string;
}

export interface BiologicalModelPreset {
  id: string;
  organ: string;
  subsystem: string;
  application: string;
  complexityTiers: {
    tier: "simple" | "intermediate" | "advanced" | "complex";
    label: string;
    description: string;
    cellComposition: string[];
    architecture: string;
    matrix: string;
    flowRegime: string;
    costScore: number; // 1-5
    handsOnTimeHours: number;
    physiologicalScore: number; // 1-5
  }[];
}

export interface LiteratureEvidenceItem {
  id: string;
  doi: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  evidenceLevel: EvidenceLevel;
  organModel: string;
  cellTypes: string[];
  architectureCode: string;
  chipMaterial: string;
  dimensions: string;
  flowRate: string;
  shearStress: string;
  duration: string;
  endpoints: string[];
  keyFinding: string;
  pdfUrl?: string;
}

export interface ReverseSearchQuery {
  chamberDiameterMm: number;
  chamberHeightUm: number;
  channelWidthUm: number;
  channelHeightUm: number;
  channelLengthMm: number;
  inletCount: number;
  outletCount: number;
  material: ChipMaterial;
  hasMembrane: boolean;
  membranePoreSizeUm?: number;
}

export interface ReverseSearchResult {
  application: string;
  compatibilityPercent: number;
  status: "ideal" | "moderate" | "requires_mod" | "not_recommended";
  reason: string;
  recommendedModifications?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  relatedArchitectureId?: string;
}
