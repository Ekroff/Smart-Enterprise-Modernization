#!/bin/bash

echo "Testing Smart Enterprise Modernization Platform Proxy"

# Test health endpoint
echo "Testing health endpoint..."
curl -X GET http://localhost/health
echo

# Test status endpoint
echo "Testing status endpoint..."
curl -X GET http://localhost/status
echo

# Test reload config endpoint
echo "Testing reload config endpoint..."
curl -X POST http://localhost/reload-config
echo

# Test dynamic routing (port 8080)
echo "Testing dynamic routing on port 8080..."
curl -X GET http://localhost:8080/api/products
echo

# Test default route (should go to legacy)
echo "Testing default route..."
curl -X GET http://localhost:8080/api/test
echo

echo "Proxy tests completed!"