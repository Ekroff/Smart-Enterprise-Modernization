import { Router, Request, Response } from 'express';

const router = Router();

// Mock data
let migrations = [
  { id: 1, name: 'User Service Migration', status: 'in-progress', progress: 45, startDate: '2023-01-15', endDate: null },
  { id: 2, name: 'Order Service Migration', status: 'completed', progress: 100, startDate: '2022-11-20', endDate: '2022-12-05' },
  { id: 3, name: 'Product Service Migration', status: 'pending', progress: 0, startDate: '2023-02-01', endDate: null }
];

// GET /api/migrations - Get all migration sessions
router.get('/', (req: Request, res: Response) => {
  res.json(migrations);
});

// GET /api/migrations/:id - Get a specific migration session
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const migration = migrations.find(m => m.id === id);
  
  if (!migration) {
    return res.status(404).json({ error: 'Migration not found' });
  }
  
  res.json(migration);
});

// POST /api/migrations - Start a new migration session
router.post('/', (req: Request, res: Response) => {
  const { name, status, progress } = req.body;
  
  if (!name || !status || progress === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const newMigration = {
    id: migrations.length + 1,
    name,
    status,
    progress,
    startDate: new Date().toISOString().split('T')[0],
    endDate: null
  };
  
  migrations.push(newMigration);
  res.status(201).json(newMigration);
});

// PUT /api/migrations/:id - Update a migration session
router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const migrationIndex = migrations.findIndex(m => m.id === id);
  
  if (migrationIndex === -1) {
    return res.status(404).json({ error: 'Migration not found' });
  }
  
  const { name, status, progress, endDate } = req.body;
  
  if (!name || !status || progress === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  migrations[migrationIndex] = {
    id,
    name,
    status,
    progress,
    startDate: migrations[migrationIndex].startDate,
    endDate
  };
  
  res.json(migrations[migrationIndex]);
});

export default router;