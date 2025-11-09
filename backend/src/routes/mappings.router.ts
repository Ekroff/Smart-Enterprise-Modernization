import { Router, Request, Response } from 'express';

const router = Router();

// Mock data
let mappings = [
  { id: 1, legacyEndpoint: '/api/v1/users', newEndpoint: '/api/v2/users', status: 'active' },
  { id: 2, legacyEndpoint: '/api/v1/orders', newEndpoint: '/api/v2/orders', status: 'active' },
  { id: 3, legacyEndpoint: '/api/v1/products', newEndpoint: '/api/v2/products', status: 'inactive' }
];

// GET /api/mappings - Get all service mappings
router.get('/', (req: Request, res: Response) => {
  res.json(mappings);
});

// GET /api/mappings/:id - Get a specific service mapping
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const mapping = mappings.find(m => m.id === id);
  
  if (!mapping) {
    return res.status(404).json({ error: 'Mapping not found' });
  }
  
  res.json(mapping);
});

// POST /api/mappings - Create a new service mapping
router.post('/', (req: Request, res: Response) => {
  const { legacyEndpoint, newEndpoint, status } = req.body;
  
  if (!legacyEndpoint || !newEndpoint || !status) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const newMapping = {
    id: mappings.length + 1,
    legacyEndpoint,
    newEndpoint,
    status
  };
  
  mappings.push(newMapping);
  res.status(201).json(newMapping);
});

// PUT /api/mappings/:id - Update a service mapping
router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const mappingIndex = mappings.findIndex(m => m.id === id);
  
  if (mappingIndex === -1) {
    return res.status(404).json({ error: 'Mapping not found' });
  }
  
  const { legacyEndpoint, newEndpoint, status } = req.body;
  
  if (!legacyEndpoint || !newEndpoint || !status) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  mappings[mappingIndex] = {
    id,
    legacyEndpoint,
    newEndpoint,
    status
  };
  
  res.json(mappings[mappingIndex]);
});

// DELETE /api/mappings/:id - Delete a service mapping
router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const mappingIndex = mappings.findIndex(m => m.id === id);
  
  if (mappingIndex === -1) {
    return res.status(404).json({ error: 'Mapping not found' });
  }
  
  mappings.splice(mappingIndex, 1);
  res.status(204).send();
});

export default router;