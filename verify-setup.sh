#!/bin/bash

# Smart Enterprise Modernization Platform - Setup Verification Script

echo "🔍 Verifying Smart Enterprise Modernization Platform setup..."

# Check if Docker is installed
if ! command -v docker &> /dev/null
then
    echo "❌ Docker is not installed"
    exit 1
fi
echo "✅ Docker is installed"

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null
then
    echo "❌ Docker Compose is not installed"
    exit 1
fi
echo "✅ Docker Compose is installed"

# Check if required directories exist
REQUIRED_DIRS=("backend" "frontend" "proxy" "etl" "databases")
for dir in "${REQUIRED_DIRS[@]}"; do
    if [ ! -d "$dir" ]; then
        echo "❌ Directory $dir is missing"
        exit 1
    fi
    echo "✅ Directory $dir exists"
done

# Check if required files exist
REQUIRED_FILES=(
    "docker-compose.yml"
    "setup.sh"
    "README.md"
    "RUNBOOK.md"
    "backend/package.json"
    "frontend/package.json"
    "proxy/Dockerfile"
    "etl/package.json"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ File $file is missing"
        exit 1
    fi
    echo "✅ File $file exists"
done

# Check if Docker services are running
echo "🔍 Checking Docker services..."
if docker-compose ps | grep -q "Up"; then
    echo "✅ Docker services are running"
else
    echo "⚠️  Docker services are not running. Starting them now..."
    docker-compose up --build -d
    sleep 10
fi

# Check if services are accessible
echo "🔍 Checking service accessibility..."

# Check backend API
if curl -s http://localhost:4000/ | grep -q "Smart Enterprise Modernization Platform API"; then
    echo "✅ Backend API is accessible"
else
    echo "⚠️  Backend API is not accessible"
fi

# Check frontend
if curl -s http://localhost:3000/ | grep -q "html"; then
    echo "✅ Frontend is accessible"
else
    echo "⚠️  Frontend is not accessible"
fi

# Check proxy
if curl -s http://localhost:8080/health | grep -q "healthy"; then
    echo "✅ Proxy is accessible"
else
    echo "⚠️  Proxy is not accessible"
fi

echo "✅ Setup verification completed!"
echo ""
echo "📱 Access the dashboard at: http://localhost:3000"
echo "🔌 API endpoint: http://localhost:4000"
echo "🔍 Proxy: http://localhost:8080"