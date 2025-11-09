#!/bin/bash

# Test script for curl examples in README

echo "Testing curl examples from README..."

# Test basic routes
echo "Testing basic routes..."
curl -s http://localhost:4000/api/routes
echo ""

curl -s http://localhost:4000/api/migrations
echo ""

curl -s http://localhost:4000/api/mappings
echo ""

# Test proxy endpoints
echo "Testing proxy endpoints..."
curl -s http://localhost:8080/api/products
echo ""

curl -s http://localhost:8080/api/users
echo ""

curl -s http://localhost:8080/api/orders
echo ""

# Test health endpoints
echo "Testing health endpoints..."
curl -s http://localhost:4000/api/health
echo ""

curl -s http://localhost:8080/health
echo ""

# Test proxy status
echo "Testing proxy status..."
curl -s http://localhost:8080/status
echo ""

echo "Test script completed!"