import { defaultConfig, AnalyzerConfig } from './config';

// Types for our analysis
export interface CodeFile {
  path: string;
  language: string;
  content: string;
  size: number; // in lines
}

export interface Dependency {
  from: string;
  to: string;
  type: 'import' | 'call' | 'inheritance' | 'reference';
}

export interface ModuleBoundary {
  name: string;
  files: string[];
  dependencies: Dependency[];
  metrics: {
    coupling: number;
    cohesion: number;
    complexity: number;
    size: number;
  };
}

export interface SeamAnalysisResult {
  boundaries: ModuleBoundary[];
  recommendations: {
    boundary: string;
    priority: number; // 1-10 scale
    reason: string;
  }[];
}

export class CodeSeamAnalyzer {
  private config: AnalyzerConfig;
  
  constructor(config: Partial<AnalyzerConfig> = {}) {
    this.config = { ...defaultConfig, ...config };
  }
  
  /**
   * Analyze a codebase and identify potential module boundaries
   * @param files Array of code files to analyze
   * @returns Analysis results with boundaries and recommendations
   */
  public analyze(files: CodeFile[]): SeamAnalysisResult {
    // Parse files to extract dependencies and structure
    const dependencies = this.extractDependencies(files);
    
    // Identify potential module boundaries
    const boundaries = this.identifyBoundaries(files, dependencies);
    
    // Calculate metrics for each boundary
    const boundariesWithMetrics = this.calculateMetrics(boundaries, dependencies);
    
    // Generate extraction recommendations
    const recommendations = this.generateRecommendations(boundariesWithMetrics);
    
    return {
      boundaries: boundariesWithMetrics,
      recommendations
    };
  }
  
  /**
   * Extract dependencies between files
   * @param files Array of code files
   * @returns Array of dependencies
   */
  private extractDependencies(files: CodeFile[]): Dependency[] {
    const dependencies: Dependency[] = [];
    
    for (const file of files) {
      // Skip unsupported languages
      if (!this.config.supportedLanguages.includes(file.language.toLowerCase())) {
        continue;
      }
      
      // Extract dependencies based on language
      switch (file.language.toLowerCase()) {
        case 'java':
          dependencies.push(...this.extractJavaDependencies(file));
          break;
        case 'cobol':
          dependencies.push(...this.extractCOBOLDependencies(file));
          break;
      }
    }
    
    return dependencies;
  }
  
  /**
   * Extract Java dependencies (imports, method calls, inheritance)
   * @param file Java file to analyze
   * @returns Array of dependencies
   */
  private extractJavaDependencies(file: CodeFile): Dependency[] {
    const dependencies: Dependency[] = [];
    const lines = file.content.split('\n');
    
    // Extract import statements
    for (const line of lines) {
      const importMatch = line.match(/import\s+([a-zA-Z0-9_.]+);/);
      if (importMatch) {
        dependencies.push({
          from: file.path,
          to: importMatch[1],
          type: 'import'
        });
      }
      
      // Extract class instantiation (simplified)
      const newMatch = line.match(/new\s+([A-Z][a-zA-Z0-9_]*)/);
      if (newMatch) {
        dependencies.push({
          from: file.path,
          to: newMatch[1],
          type: 'call'
        });
      }
    }
    
    return dependencies;
  }
  
  /**
   * Extract COBOL dependencies (calls, copies)
   * @param file COBOL file to analyze
   * @returns Array of dependencies
   */
  private extractCOBOLDependencies(file: CodeFile): Dependency[] {
    const dependencies: Dependency[] = [];
    const lines = file.content.split('\n');
    
    for (const line of lines) {
      // Extract CALL statements
      const callMatch = line.match(/CALL\s+'([A-Z0-9-]+)'/i);
      if (callMatch) {
        dependencies.push({
          from: file.path,
          to: callMatch[1],
          type: 'call'
        });
      }
      
      // Extract COPY statements
      const copyMatch = line.match(/COPY\s+([A-Z0-9-]+)/i);
      if (copyMatch) {
        dependencies.push({
          from: file.path,
          to: copyMatch[1],
          type: 'import'
        });
      }
    }
    
    return dependencies;
  }
  
  /**
   * Identify potential module boundaries based on dependencies
   * @param files Array of code files
   * @param dependencies Array of dependencies
   * @returns Array of module boundaries
   */
  private identifyBoundaries(files: CodeFile[], dependencies: Dependency[]): ModuleBoundary[] {
    const boundaries: ModuleBoundary[] = [];
    
    // Group files by package/directory for Java
    const javaFiles = files.filter(f => f.language.toLowerCase() === 'java');
    const packageGroups = new Map<string, CodeFile[]>();
    
    for (const file of javaFiles) {
      // Extract package name from file path (simplified)
      const packageName = file.path.split('/').slice(0, -1).join('.');
      if (!packageGroups.has(packageName)) {
        packageGroups.set(packageName, []);
      }
      packageGroups.get(packageName)!.push(file);
    }
    
    // Create boundaries for each package
    for (const [packageName, packageFiles] of packageGroups) {
      boundaries.push({
        name: packageName,
        files: packageFiles.map(f => f.path),
        dependencies: [],
        metrics: {
          coupling: 0,
          cohesion: 0,
          complexity: 0,
          size: packageFiles.length
        }
      });
    }
    
    // For COBOL, group by program sections (simplified)
    const cobolFiles = files.filter(f => f.language.toLowerCase() === 'cobol');
    if (cobolFiles.length > 0) {
      boundaries.push({
        name: 'COBOL_Programs',
        files: cobolFiles.map(f => f.path),
        dependencies: [],
        metrics: {
          coupling: 0,
          cohesion: 0,
          complexity: 0,
          size: cobolFiles.length
        }
      });
    }
    
    return boundaries;
  }
  
  /**
   * Calculate metrics for each boundary
   * @param boundaries Array of module boundaries
   * @param dependencies Array of dependencies
   * @returns Boundaries with calculated metrics
   */
  private calculateMetrics(boundaries: ModuleBoundary[], dependencies: Dependency[]): ModuleBoundary[] {
    return boundaries.map(boundary => {
      // Calculate coupling (external dependencies)
      const externalDeps = dependencies.filter(dep => 
        boundary.files.includes(dep.from) && !boundary.files.includes(dep.to)
      );
      
      // Calculate cohesion (internal dependencies)
      const internalDeps = dependencies.filter(dep => 
        boundary.files.includes(dep.from) && boundary.files.includes(dep.to)
      );
      
      // Simplified metrics calculation
      const coupling = Math.min(1, externalDeps.length / Math.max(1, boundary.files.length));
      const cohesion = Math.min(1, internalDeps.length / Math.max(1, boundary.files.length));
      const complexity = Math.min(1, (externalDeps.length + internalDeps.length) / 10);
      
      return {
        ...boundary,
        dependencies: externalDeps,
        metrics: {
          coupling,
          cohesion,
          complexity,
          size: boundary.files.length
        }
      };
    });
  }
  
  /**
   * Generate extraction recommendations based on metrics
   * @param boundaries Array of boundaries with metrics
   * @returns Array of recommendations
   */
  private generateRecommendations(boundaries: ModuleBoundary[]): SeamAnalysisResult['recommendations'] {
    return boundaries.map(boundary => {
      // Calculate priority based on weighted metrics
      const priority = Math.round(
        (boundary.metrics.coupling * this.config.couplingWeight +
         (1 - boundary.metrics.cohesion) * this.config.cohesionWeight +
         boundary.metrics.complexity * this.config.complexityWeight +
         (boundary.metrics.size / 100) * this.config.sizeWeight) * 10
      );
      
      // Determine reason for recommendation
      let reason = '';
      if (boundary.metrics.coupling > this.config.highCouplingThreshold) {
        reason = 'High coupling with other modules';
      } else if (boundary.metrics.cohesion < this.config.lowCohesionThreshold) {
        reason = 'Low internal cohesion';
      } else if (boundary.metrics.complexity > this.config.complexityThreshold / 10) {
        reason = 'High complexity';
      } else if (boundary.metrics.size > 10) {
        reason = 'Large module size';
      } else {
        reason = 'Good candidate for modularization';
      }
      
      return {
        boundary: boundary.name,
        priority: Math.max(1, Math.min(10, priority)),
        reason
      };
    });
  }
}