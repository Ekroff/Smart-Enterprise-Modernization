import { Router, Request, Response } from 'express';

const router = Router();

// Mock data storage
let routes = [
  { 
    id: 1, 
    endpoint: '/api/users', 
    legacy_target: 'user-service-v1', 
    new_target: 'user-service-v2', 
    percent: 50,
    status: 'active'
  },
  { 
    id: 2, 
    endpoint: '/api/orders', 
    legacy_target: 'order-service-v1', 
    new_target: 'order-service-v2', 
    percent: 30,
    status: 'active'
  },
  { 
    id: 3, 
    endpoint: '/api/products', 
    legacy_target: 'product-service-v1', 
    new_target: 'product-service-v2', 
    percent: 70,
    status: 'active'
  }
];

let shadowModeEnabled = false;

// GET /api/health - Health check endpoint
router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'backend-api'
  });
});

// POST /api/routes - Add/Update route rule
router.post('/routes', (req: Request, res: Response) => {
  try {
    const { endpoint, legacy_target, new_target, percent, status } = req.body;

    // Validate required fields
    if (!endpoint || !legacy_target || !new_target || percent === undefined) {
      return res.status(400).json({ 
        error: 'Missing required fields: endpoint, legacy_target, new_target, percent' 
      });
    }

    // Check if route already exists
    const existingRouteIndex = routes.findIndex(r => r.endpoint === endpoint);
    
    if (existingRouteIndex !== -1) {
      // Update existing route
      routes[existingRouteIndex] = {
        ...routes[existingRouteIndex],
        legacy_target,
        new_target,
        percent,
        status: status || 'active'
      };
      return res.json(routes[existingRouteIndex]);
    } else {
      // Create new route
      const newRoute = {
        id: routes.length + 1,
        endpoint,
        legacy_target,
        new_target,
        percent,
        status: status || 'active'
      };
      routes.push(newRoute);
      return res.status(201).json(newRoute);
    }
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/routes - List all active routes
router.get('/routes', (req: Request, res: Response) => {
  try {
    const activeRoutes = routes.filter(route => route.status === 'active');
    return res.json(activeRoutes);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/rollback - Roll back all routes to legacy
router.post('/rollback', (req: Request, res: Response) => {
  try {
    routes = routes.map(route => ({
      ...route,
      percent: 0,
      status: 'rollback'
    }));
    return res.json({ message: 'All routes rolled back to legacy' });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/shadow-toggle - Enable/disable shadow mode
router.post('/shadow-toggle', (req: Request, res: Response) => {
  try {
    const { enabled } = req.body;
    
    if (enabled !== undefined) {
      shadowModeEnabled = enabled;
    } else {
      shadowModeEnabled = !shadowModeEnabled;
    }
    
    return res.json({ 
      message: `Shadow mode ${shadowModeEnabled ? 'enabled' : 'disabled'}`,
      shadowModeEnabled 
    });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/metrics - Return dummy metrics
router.get('/metrics', (req: Request, res: Response) => {
  try {
    // Dummy metrics data
    const metrics = {
      error_percentage: 2.4,
      latency_ms: 142,
      status: 'operational'
    };
    return res.json(metrics);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;