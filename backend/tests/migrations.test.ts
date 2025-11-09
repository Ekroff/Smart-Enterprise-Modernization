import request from 'supertest';
import app from '../src/server';

describe('Migrations API', () => {
  it('should get all migrations', async () => {
    const response = await request(app).get('/api/migrations');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('should get a specific migration by ID', async () => {
    const response = await request(app).get('/api/migrations/1');
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });

  it('should return 404 for non-existent migration', async () => {
    const response = await request(app).get('/api/migrations/999');
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Migration not found');
  });

  it('should create a new migration', async () => {
    const newMigration = {
      name: 'Test Migration',
      status: 'pending',
      progress: 0
    };

    const response = await request(app)
      .post('/api/migrations')
      .send(newMigration)
      .set('Accept', 'application/json');

    expect(response.status).toBe(201);
    expect(response.body.name).toBe(newMigration.name);
    expect(response.body.status).toBe(newMigration.status);
    expect(response.body.progress).toBe(newMigration.progress);
    expect(response.body.id).toBeDefined();
    expect(response.body.startDate).toBeDefined();
  });

  it('should return 400 when creating migration with missing fields', async () => {
    const invalidMigration = {
      name: 'Test Migration'
      // Missing other required fields
    };

    const response = await request(app)
      .post('/api/migrations')
      .send(invalidMigration)
      .set('Accept', 'application/json');

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Missing required fields');
  });

  it('should update an existing migration', async () => {
    const updatedMigration = {
      name: 'Updated Migration',
      status: 'in-progress',
      progress: 50,
      endDate: null
    };

    const response = await request(app)
      .put('/api/migrations/1')
      .send(updatedMigration)
      .set('Accept', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body.name).toBe(updatedMigration.name);
    expect(response.body.status).toBe(updatedMigration.status);
    expect(response.body.progress).toBe(updatedMigration.progress);
  });

  it('should return 404 when updating non-existent migration', async () => {
    const updatedMigration = {
      name: 'Updated Migration',
      status: 'in-progress',
      progress: 50
    };

    const response = await request(app)
      .put('/api/migrations/999')
      .send(updatedMigration)
      .set('Accept', 'application/json');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Migration not found');
  });
});