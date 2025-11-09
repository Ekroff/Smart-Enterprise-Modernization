#!/bin/bash

# Smart Enterprise Modernization Platform Setup Script

echo "🚀 Setting up Smart Enterprise Modernization Platform..."

# Create necessary directories
echo "📁 Creating project directories..."
mkdir -p backend
mkdir -p frontend
mkdir -p proxy
mkdir -p databases/mysql/init
mkdir -p databases/postgres/init
mkdir -p etl

# Check if Docker is installed
if ! command -v docker &> /dev/null
then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null
then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "🐳 Building and starting services..."
docker-compose up --build -d

echo "⏳ Waiting for services to start..."
sleep 10

echo "📋 Checking service status..."
docker-compose ps

echo "✅ Setup complete!"
echo ""
echo "📱 Access the dashboard at: http://localhost:3000"
echo "🔌 API endpoint: http://localhost:4000"
echo "🔍 Proxy: http://localhost:8080"
echo ""
echo "🧪 To test the API, run:"
echo "   curl http://localhost:4000/api/routes"
echo "   curl http://localhost:4000/api/migrations"
echo "   curl http://localhost:4000/api/mappings"
echo ""
echo "🔄 To run ETL sync:"
echo "   docker-compose exec etl npm run sync-products"