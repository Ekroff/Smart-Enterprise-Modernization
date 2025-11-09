import request from 'supertest';
import app from '../src/server';

describe('API Routes', () => {
  // Test POST /api/routes
  it('should add a new route rule', async () => {
    const newRoute = {
      endpoint: '/api/test',
      legacy_target: 'test-service-v1',
      new_target: 'test-service-v2',
      percent: 50,
      status: 'active'
    };

    const response = await request(app)
      .post('/api/routes')
      .send(newRoute)
      .set('Accept', 'application/json');

    expect(response.status).toBe(201);
    expect(response.body.endpoint).toBe(newRoute.endpoint);
    expect(response.body.legacy_target).toBe(newRoute.legacy_target);
    expect(response.body.new_target).toBe(newRoute.new_target);
    expect(response.body.percent).toBe(newRoute.percent);
  });

  // Test GET /api/routes
  it('should list all active routes', async () => {
    const response = await request(app).get('/api/routes');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  // Test POST /api/rollback
  it('should rollback all routes to legacy', async () => {
    const response = await request(app)
      .post('/api/rollback')
      .set('Accept', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('All routes rolled back to legacy');
  });

  // Test POST /api/shadow-toggle
  it('should toggle shadow mode', async () => {
    const response = await request(app)
      .post('/api/shadow-toggle')
      .send({ enabled: true })
      .set('Accept', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body.shadowModeEnabled).toBe(true);
  });

  // Test GET /api/metrics
  it('should return metrics', async () => {
    const response = await request(app).get('/api/metrics');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('error_percentage');
    expect(response.body).toHaveProperty('latency_ms');
    expect(response.body).toHaveProperty('status');
  });
});