#!/bin/bash

echo "Testing Smart Enterprise Modernization Platform API"

# Test base endpoint
echo "Testing base endpoint..."
curl -X GET http://localhost:3001/ -H "Content-Type: application/json"
echo

# Test adding a route
echo "Testing adding a route..."
curl -X POST http://localhost:3001/api/routes \
  -H "Content-Type: application/json" \
  -d '{
    "endpoint": "/api/test",
    "legacy_target": "test-service-v1",
    "new_target": "test-service-v2",
    "percent": 50
  }'
echo

# Test listing routes
echo "Testing listing routes..."
curl -X GET http://localhost:3001/api/routes
echo

# Test rollback
echo "Testing rollback..."
curl -X POST http://localhost:3001/api/rollback
echo

# Test shadow mode toggle
echo "Testing shadow mode toggle..."
curl -X POST http://localhost:3001/api/shadow-toggle \
  -H "Content-Type: application/json" \
  -d '{"enabled": true}'
echo

# Test metrics
echo "Testing metrics..."
curl -X GET http://localhost:3001/api/metrics
echo

echo "API tests completed!"