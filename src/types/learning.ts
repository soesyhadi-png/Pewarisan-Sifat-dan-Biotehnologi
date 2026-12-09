export type Genotype = 'BB' | 'Bb' | 'bb';

export type SampleSize = 10 | 40 | 100;

export type StageIndex = 0 | 1 | 2 | 3 | 4;

export interface TraitContext {
  id: string;
  label: string;
  dominantTrait: string;
  recessiveTrait: string;
}

export interface OffspringIndividual {
  id: number;
  genotype: Genotype;
  isDominant: boolean;
}

export interface SimulationResult {
  parentA: Genotype;
  parentB: Genotype;
  sampleSize: SampleSize;
  traitId: string;
  domCount: number;
  recCount: number;
  bbHomCount: number;
  bbHetCount: number;
  bbRecCount: number;
  domPct: number;
  recPct: number;
  theoreticalDomPct: number;
  theoreticalRecPct: number;
  individuals: OffspringIndividual[];
}

export type SubstrateId = 'kedelai' | 'singkong' | 'susu';
export type MicrobeId = 'rhizopus' | 'saccharomyces' | 'lactobacillus' | 'none';

export interface FermentationState {
  substrate: SubstrateId;
  microbe: MicrobeId;
  temperature: number;
  hygienic: boolean;
}

export interface ChallengeOption {
  value: string;
  label: string;
}

export interface ChallengeItem {
  id: string;
  category: string;
  prompt: string;
  options: ChallengeOption[];
  correct: string;
  explanationOk: string;
  explanationErr: string;
}

export interface ConceptModule {
  id: string;
  heading: string;
  summary: string;
  keyPoints: string[];
  misconceptionLabel: string;
  misconceptionText: string;
}

export interface StudentState {
  stage: StageIndex;
  studentName: string;
  studentAttendance: string;
  studentClass: string;
  prediction: string;
  simResult: SimulationResult | null;
  fermentationNote: string;
  answers: Record<string, string>;
  refChange: string;
  refDaily: string;
  updatedAt: string;
}
