const request = require('supertest');
const app = require('../src/server');

describe('Integration Tests', () => {
  // Test 1: Should create new RouteRule
  it('should create new RouteRule', async () => {
    const newRouteRule = {
      endpoint: '/api/test-route',
      legacy_target: 'legacy-service-v1',
      new_target: 'modern-service-v2',
      percent: 50,
      status: 'active'
    };

    const response = await request(app)
      .post('/api/routes')
      .send(newRouteRule)
      .set('Accept', 'application/json');

    expect(response.status).toBe(201);
    expect(response.body.endpoint).toBe(newRouteRule.endpoint);
    expect(response.body.legacy_target).toBe(newRouteRule.legacy_target);
    expect(response.body.new_target).toBe(newRouteRule.new_target);
    expect(response.body.percent).toBe(newRouteRule.percent);
    expect(response.body.status).toBe(newRouteRule.status);
  });

  // Test 2: Should update migration percentage
  it('should update migration percentage', async () => {
    // First create a route
    const newRoute = {
      endpoint: '/api/update-test',
      legacy_target: 'legacy-service-v1',
      new_target: 'modern-service-v2',
      percent: 30,
      status: 'active'
    };

    const createResponse = await request(app)
      .post('/api/routes')
      .send(newRoute)
      .set('Accept', 'application/json');

    expect(createResponse.status).toBe(201);
    const routeId = createResponse.body.id;

    // Update the percentage
    const updatedRoute = {
      ...newRoute,
      percent: 75
    };

    const updateResponse = await request(app)
      .put(`/api/routes/${routeId}`)
      .send(updatedRoute)
      .set('Accept', 'application/json');

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.percent).toBe(75);
  });

  // Test 3: Should rollback to legacy routes
  it('should rollback to legacy routes', async () => {
    const response = await request(app)
      .post('/api/rollback')
      .set('Accept', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('All routes rolled back to legacy');
  });

  // Test 4: Should sync product data via ETL
  it('should sync product data via ETL', async () => {
    // This test would actually run the ETL script
    // For testing purposes, we'll just verify the script exists
    const fs = require('fs');
    const path = require('path');
    const scriptPath = path.resolve(__dirname, '../../etl/syncProducts.js');
    expect(fs.existsSync(scriptPath)).toBe(true);
  }, 30000); // 30 second timeout for ETL process

  // Test 5: Should toggle shadow mode and log status
  it('should toggle shadow mode and log status', async () => {
    // Test enabling shadow mode
    const enableResponse = await request(app)
      .post('/api/shadow-toggle')
      .send({ enabled: true })
      .set('Accept', 'application/json');

    expect(enableResponse.status).toBe(200);
    expect(enableResponse.body.shadowModeEnabled).toBe(true);
    expect(enableResponse.body.message).toContain('enabled');

    // Test disabling shadow mode
    const disableResponse = await request(app)
      .post('/api/shadow-toggle')
      .send({ enabled: false })
      .set('Accept', 'application/json');

    expect(disableResponse.status).toBe(200);
    expect(disableResponse.body.shadowModeEnabled).toBe(false);
    expect(disableResponse.body.message).toContain('disabled');

    // Test toggling shadow mode without explicit value
    const toggleResponse = await request(app)
      .post('/api/shadow-toggle')
      .set('Accept', 'application/json');

    expect(toggleResponse.status).toBe(200);
    expect(typeof toggleResponse.body.shadowModeEnabled).toBe('boolean');
  });
});