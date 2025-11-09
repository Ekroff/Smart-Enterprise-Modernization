#!/bin/bash

echo "Testing Product ETL Sync Process"

echo "Running product sync..."
node syncProducts.js

echo ""
echo "Product ETL sync test completed!"