import request from 'supertest';
import app from '../src/server';

describe('Routes API', () => {
  it('should get all routes', async () => {
    const response = await request(app).get('/api/routes');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('should get a specific route by ID', async () => {
    const response = await request(app).get('/api/routes/1');
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });

  it('should return 404 for non-existent route', async () => {
    const response = await request(app).get('/api/routes/999');
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Route not found');
  });

  it('should create a new route', async () => {
    const newRoute = {
      path: '/api/test',
      legacyService: 'test-service-v1',
      newService: 'test-service-v2',
      percentage: 50
    };

    const response = await request(app)
      .post('/api/routes')
      .send(newRoute)
      .set('Accept', 'application/json');

    expect(response.status).toBe(201);
    expect(response.body.path).toBe(newRoute.path);
    expect(response.body.legacyService).toBe(newRoute.legacyService);
    expect(response.body.newService).toBe(newRoute.newService);
    expect(response.body.percentage).toBe(newRoute.percentage);
    expect(response.body.id).toBeDefined();
  });

  it('should return 400 when creating route with missing fields', async () => {
    const invalidRoute = {
      path: '/api/test'
      // Missing other required fields
    };

    const response = await request(app)
      .post('/api/routes')
      .send(invalidRoute)
      .set('Accept', 'application/json');

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Missing required fields');
  });

  it('should update an existing route', async () => {
    const updatedRoute = {
      path: '/api/updated',
      legacyService: 'updated-service-v1',
      newService: 'updated-service-v2',
      percentage: 75
    };

    const response = await request(app)
      .put('/api/routes/1')
      .send(updatedRoute)
      .set('Accept', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body.path).toBe(updatedRoute.path);
    expect(response.body.legacyService).toBe(updatedRoute.legacyService);
    expect(response.body.newService).toBe(updatedRoute.newService);
    expect(response.body.percentage).toBe(updatedRoute.percentage);
  });

  it('should return 404 when updating non-existent route', async () => {
    const updatedRoute = {
      path: '/api/updated',
      legacyService: 'updated-service-v1',
      newService: 'updated-service-v2',
      percentage: 75
    };

    const response = await request(app)
      .put('/api/routes/999')
      .send(updatedRoute)
      .set('Accept', 'application/json');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Route not found');
  });

  it('should delete a route', async () => {
    // First create a route to delete
    const newRoute = {
      path: '/api/delete-test',
      legacyService: 'delete-service-v1',
      newService: 'delete-service-v2',
      percentage: 50
    };

    const createResponse = await request(app)
      .post('/api/routes')
      .send(newRoute)
      .set('Accept', 'application/json');

    expect(createResponse.status).toBe(201);
    const routeId = createResponse.body.id;

    // Then delete it
    const deleteResponse = await request(app).delete(`/api/routes/${routeId}`);
    expect(deleteResponse.status).toBe(204);
  });

  it('should return 404 when deleting non-existent route', async () => {
    const response = await request(app).delete('/api/routes/999');
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Route not found');
  });
});