#!/bin/bash

echo "Testing Dynamic Routing Functionality"

# Test that /api/products routes to modern service (100%)
echo "Testing /api/products route (should go to modern service)..."
for i in {1..5}
do
  echo "Request $i:"
  curl -s -w "\nHTTP Code: %{http_code}\n" http://localhost:8080/api/products
  echo "------------------------"
done

# Test that other routes go to legacy service by default
echo "Testing /api/test route (should go to legacy service)..."
curl -s -w "\nHTTP Code: %{http_code}\n" http://localhost:8080/api/test
echo "------------------------"

# Test health check
echo "Testing health check..."
curl -s http://localhost/health
echo

# Test status endpoint
echo "Testing status endpoint..."
curl -s http://localhost/status
echo

echo "Dynamic routing tests completed!"