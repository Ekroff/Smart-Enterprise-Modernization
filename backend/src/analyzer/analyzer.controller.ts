import { Request, Response } from 'express';
import { CodeSeamAnalyzer, CodeFile } from './analyzer.service';

/**
 * Controller for the AI Code Seam Analyzer
 */
export class AnalyzerController {
  private analyzer: CodeSeamAnalyzer;
  
  constructor() {
    this.analyzer = new CodeSeamAnalyzer();
  }
  
  /**
   * Analyze a codebase and return modularization recommendations
   * @param req Express request
   * @param res Express response
   */
  public async analyzeCodebase(req: Request, res: Response) {
    try {
      // Extract code files from request body
      const { files } = req.body;
      
      // Validate input
      if (!files || !Array.isArray(files)) {
        return res.status(400).json({
          error: 'Invalid input: files array is required'
        });
      }
      
      // Convert to CodeFile objects
      const codeFiles: CodeFile[] = files.map((file: any) => ({
        path: file.path,
        language: file.language,
        content: file.content,
        size: file.content ? file.content.split('\n').length : 0
      }));
      
      // Perform analysis
      const result = this.analyzer.analyze(codeFiles);
      
      // Return results
      return res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error analyzing codebase:', error);
      return res.status(500).json({
        error: 'Internal server error during analysis'
      });
    }
  }
  
  /**
   * Get analyzer configuration
   * @param req Express request
   * @param res Express response
   */
  public getConfiguration(req: Request, res: Response) {
    try {
      // In a real implementation, this would return the actual configuration
      return res.status(200).json({
        success: true,
        data: {
          supportedLanguages: ['java', 'cobol'],
          thresholds: {
            highCoupling: 0.7,
            lowCohesion: 0.3,
            complexity: 10
          },
          weights: {
            coupling: 0.3,
            cohesion: 0.2,
            complexity: 0.3,
            size: 0.2
          }
        }
      });
    } catch (error) {
      console.error('Error getting configuration:', error);
      return res.status(500).json({
        error: 'Internal server error retrieving configuration'
      });
    }
  }
  
  /**
   * Update analyzer configuration
   * @param req Express request
   * @param res Express response
   */
  public updateConfiguration(req: Request, res: Response) {
    try {
      // In a real implementation, this would update the configuration
      return res.status(200).json({
        success: true,
        message: 'Configuration updated successfully'
      });
    } catch (error) {
      console.error('Error updating configuration:', error);
      return res.status(500).json({
        error: 'Internal server error updating configuration'
      });
    }
  }
}