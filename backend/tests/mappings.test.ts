import request from 'supertest';
import app from '../src/server';

describe('Mappings API', () => {
  it('should get all mappings', async () => {
    const response = await request(app).get('/api/mappings');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('should get a specific mapping by ID', async () => {
    const response = await request(app).get('/api/mappings/1');
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });

  it('should return 404 for non-existent mapping', async () => {
    const response = await request(app).get('/api/mappings/999');
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Mapping not found');
  });

  it('should create a new mapping', async () => {
    const newMapping = {
      legacyEndpoint: '/api/v1/test',
      newEndpoint: '/api/v2/test',
      status: 'active'
    };

    const response = await request(app)
      .post('/api/mappings')
      .send(newMapping)
      .set('Accept', 'application/json');

    expect(response.status).toBe(201);
    expect(response.body.legacyEndpoint).toBe(newMapping.legacyEndpoint);
    expect(response.body.newEndpoint).toBe(newMapping.newEndpoint);
    expect(response.body.status).toBe(newMapping.status);
    expect(response.body.id).toBeDefined();
  });

  it('should return 400 when creating mapping with missing fields', async () => {
    const invalidMapping = {
      legacyEndpoint: '/api/v1/test'
      // Missing other required fields
    };

    const response = await request(app)
      .post('/api/mappings')
      .send(invalidMapping)
      .set('Accept', 'application/json');

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Missing required fields');
  });

  it('should update an existing mapping', async () => {
    const updatedMapping = {
      legacyEndpoint: '/api/v1/updated',
      newEndpoint: '/api/v2/updated',
      status: 'inactive'
    };

    const response = await request(app)
      .put('/api/mappings/1')
      .send(updatedMapping)
      .set('Accept', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body.legacyEndpoint).toBe(updatedMapping.legacyEndpoint);
    expect(response.body.newEndpoint).toBe(updatedMapping.newEndpoint);
    expect(response.body.status).toBe(updatedMapping.status);
  });

  it('should return 404 when updating non-existent mapping', async () => {
    const updatedMapping = {
      legacyEndpoint: '/api/v1/updated',
      newEndpoint: '/api/v2/updated',
      status: 'inactive'
    };

    const response = await request(app)
      .put('/api/mappings/999')
      .send(updatedMapping)
      .set('Accept', 'application/json');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Mapping not found');
  });

  it('should delete a mapping', async () => {
    // First create a mapping to delete
    const newMapping = {
      legacyEndpoint: '/api/v1/delete-test',
      newEndpoint: '/api/v2/delete-test',
      status: 'active'
    };

    const createResponse = await request(app)
      .post('/api/mappings')
      .send(newMapping)
      .set('Accept', 'application/json');

    expect(createResponse.status).toBe(201);
    const mappingId = createResponse.body.id;

    // Then delete it
    const deleteResponse = await request(app).delete(`/api/mappings/${mappingId}`);
    expect(deleteResponse.status).toBe(204);
  });

  it('should return 404 when deleting non-existent mapping', async () => {
    const response = await request(app).delete('/api/mappings/999');
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Mapping not found');
  });
});