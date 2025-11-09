// Configuration for the AI Code Seam Analyzer
export interface AnalyzerConfig {
  // Supported languages
  supportedLanguages: string[];
  
  // Analysis thresholds
  highCouplingThreshold: number;
  lowCohesionThreshold: number;
  complexityThreshold: number;
  
  // Priority weights for extraction recommendations
  couplingWeight: number;
  cohesionWeight: number;
  complexityWeight: number;
  sizeWeight: number;
}

export const defaultConfig: AnalyzerConfig = {
  supportedLanguages: ['java', 'cobol'],
  highCouplingThreshold: 0.7,
  lowCohesionThreshold: 0.3,
  complexityThreshold: 10,
  couplingWeight: 0.3,
  cohesionWeight: 0.2,
  complexityWeight: 0.3,
  sizeWeight: 0.2
};