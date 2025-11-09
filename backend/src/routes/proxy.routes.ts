import { Router } from 'express';
import { reloadProxyConfig, getProxyStatus } from '../controllers/proxy.controller';

const router = Router();

// POST /api/proxy/reload - Trigger proxy configuration reload
router.post('/proxy/reload', reloadProxyConfig);

// GET /api/proxy/status - Get proxy status
router.get('/proxy/status', getProxyStatus);

export default router;