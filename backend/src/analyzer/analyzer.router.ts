import { Router, Request, Response } from 'express';
import { AnalyzerController } from './analyzer.controller';

const router = Router();
const analyzerController = new AnalyzerController();

// POST /api/analyzer/analyze - Analyze a codebase
router.post('/analyze', (req: Request, res: Response) => analyzerController.analyzeCodebase(req, res));

// GET /api/analyzer/config - Get analyzer configuration
router.get('/config', (req: Request, res: Response) => analyzerController.getConfiguration(req, res));

// PUT /api/analyzer/config - Update analyzer configuration
router.put('/config', (req: Request, res: Response) => analyzerController.updateConfiguration(req, res));

export default router;