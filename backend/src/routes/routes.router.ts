import { Router, Request, Response } from 'express';

const router = Router();

// Mock data
let routes = [
  { id: 1, path: '/api/users', legacyService: 'user-service-v1', newService: 'user-service-v2', percentage: 50 },
  { id: 2, path: '/api/orders', legacyService: 'order-service-v1', newService: 'order-service-v2', percentage: 30 },
  { id: 3, path: '/api/products', legacyService: 'product-service-v1', newService: 'product-service-v2', percentage: 70 }
];

// GET /api/routes - Get all routing rules
router.get('/', (req: Request, res: Response) => {
  res.json(routes);
});

// GET /api/routes/:id - Get a specific routing rule
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const route = routes.find(r => r.id === id);
  
  if (!route) {
    return res.status(404).json({ error: 'Route not found' });
  }
  
  res.json(route);
});

// POST /api/routes - Create a new routing rule
router.post('/', (req: Request, res: Response) => {
  const { path, legacyService, newService, percentage } = req.body;
  
  if (!path || !legacyService || !newService || percentage === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const newRoute = {
    id: routes.length + 1,
    path,
    legacyService,
    newService,
    percentage
  };
  
  routes.push(newRoute);
  res.status(201).json(newRoute);
});

// PUT /api/routes/:id - Update a routing rule
router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const routeIndex = routes.findIndex(r => r.id === id);
  
  if (routeIndex === -1) {
    return res.status(404).json({ error: 'Route not found' });
  }
  
  const { path, legacyService, newService, percentage } = req.body;
  
  if (!path || !legacyService || !newService || percentage === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  routes[routeIndex] = {
    id,
    path,
    legacyService,
    newService,
    percentage
  };
  
  res.json(routes[routeIndex]);
});

// DELETE /api/routes/:id - Delete a routing rule
router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const routeIndex = routes.findIndex(r => r.id === id);
  
  if (routeIndex === -1) {
    return res.status(404).json({ error: 'Route not found' });
  }
  
  routes.splice(routeIndex, 1);
  res.status(204).send();
});

export default router;