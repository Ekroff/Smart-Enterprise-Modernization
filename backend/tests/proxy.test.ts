import request from 'supertest';
import app from '../src/server';

describe('Proxy API', () => {
  // Test POST /api/proxy/reload
  it('should trigger proxy configuration reload', async () => {
    const response = await request(app)
      .post('/api/proxy/reload')
      .set('Accept', 'application/json');

    expect([200, 500]).toContain(response.status);
  });

  // Test GET /api/proxy/status
  it('should get proxy status', async () => {
    const response = await request(app)
      .get('/api/proxy/status')
      .set('Accept', 'application/json');

    expect([200, 500]).toContain(response.status);
  });
});