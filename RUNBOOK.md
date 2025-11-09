# Smart Enterprise Modernization Platform - Runbook

## 🚀 Getting Started

### Prerequisites
- Docker and Docker Compose installed
- Node.js 16+ (for local development)
- npm or yarn

### Quick Start
```bash
# Clone the repository
git clone <repo-url>
cd smart-enterprise-modernization

# Run the setup script
./setup.sh

# Or manually start with Docker Compose
docker-compose up --build -d
```

## 🐳 Docker Services

### Starting All Services
```bash
docker-compose up --build -d
```

### Stopping All Services
```bash
docker-compose down
```

### Viewing Service Logs
```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs backend
docker-compose logs frontend
docker-compose logs proxy
```

### Service Ports
- **Frontend Dashboard**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **Proxy**: http://localhost:8080
- **MySQL**: localhost:3306
- **PostgreSQL**: localhost:5432

## 🧪 Testing

### API Testing
```bash
# Get all routes
curl http://localhost:4000/api/routes

# Get all migrations
curl http://localhost:4000/api/migrations

# Get all mappings
curl http://localhost:4000/api/mappings

# Create a new route
curl -X POST http://localhost:4000/api/routes \
  -H "Content-Type: application/json" \
  -d '{"path":"/api/test","legacyService":"test-v1","newService":"test-v2","percentage":50}'

# Update a route
curl -X PUT http://localhost:4000/api/routes/1 \
  -H "Content-Type: application/json" \
  -d '{"path":"/api/updated","legacyService":"updated-v1","newService":"updated-v2","percentage":75}'

# Delete a route
curl -X DELETE http://localhost:4000/api/routes/1
```

### Running Backend Tests
```bash
cd backend
npm test
```

### Running Frontend Tests
```bash
cd frontend
npm test
```

## 🔄 ETL Process

### Running ETL Synchronization
```bash
# Using Docker Compose
docker-compose exec etl npm run sync-products

# Or run the ETL script directly
cd etl
node syncProducts.js
```

### ETL Configuration
The ETL process is configured through environment variables:
- `SOURCE_DB_HOST`: MySQL host (default: localhost)
- `SOURCE_DB_USER`: MySQL user (default: root)
- `SOURCE_DB_PASSWORD`: MySQL password (default: password)
- `SOURCE_DB_NAME`: MySQL database name (default: legacy_db)
- `TARGET_DB_HOST`: PostgreSQL host (default: localhost)
- `TARGET_DB_USER`: PostgreSQL user (default: postgres)
- `TARGET_DB_PASSWORD`: PostgreSQL password (default: password)
- `TARGET_DB_NAME`: PostgreSQL database name (default: modern_db)

## 🛠️ Development

### Backend Development
```bash
cd backend
npm install
npm run dev
```

### Frontend Development
```bash
cd frontend
npm install
npm start
```

### Proxy Development
To reload NGINX configuration:
```bash
docker-compose exec proxy nginx -s reload
```

## 📊 Dashboard Usage

### Navigation
1. **Dashboard**: Overview of migration progress and system health
2. **Migrations**: Manage migration sessions and view details
3. **Routes**: Configure routing rules between legacy and modern services

### Key Features
- **Migration Sliders**: Adjust traffic percentage between legacy and modern services
- **Kill Switch**: Instantly redirect all traffic to legacy system
- **Shadow Mode**: Mirror traffic to both systems for testing
- **Real-time Metrics**: Monitor migration progress and system performance

## 🚨 Troubleshooting

### Common Issues

#### Services Not Starting
1. Check Docker is running
2. Verify ports are not in use
3. Check Docker Compose logs for errors

#### Database Connection Issues
1. Verify database credentials in docker-compose.yml
2. Check if databases are running
3. Ensure network connectivity between services

#### API Errors
1. Check backend logs for errors
2. Verify environment variables are set correctly
3. Ensure required dependencies are installed

### Useful Commands
```bash
# Rebuild all services
docker-compose up -d --build

# Restart a specific service
docker-compose restart backend

# View resource usage
docker stats

# Execute commands in a running container
docker-compose exec backend sh
```

## 🔧 Configuration

### Environment Variables
All services can be configured through environment variables in docker-compose.yml:

#### Backend
- `NODE_ENV`: Environment (development/production)
- Database connection settings

#### Frontend
- `REACT_APP_API_URL`: Backend API URL

#### Proxy
- NGINX configuration in proxy/nginx.conf

## 📈 Monitoring

The platform includes built-in monitoring through the dashboard, which displays real-time metrics and health status of all services.

### Health Checks
Each service includes health checks that can be monitored through Docker:
```bash
docker-compose ps
```

### Performance Metrics
The dashboard displays key performance metrics:
- Error rates
- Latency measurements
- Service status
- Migration progress

## 🚀 Advanced Features

### Shadow Mode
Shadow mode allows you to mirror traffic to both legacy and modern services for testing without affecting production traffic.

To enable shadow mode:
```bash
curl -X POST http://localhost:4000/api/shadow-toggle -H "Content-Type: application/json" -d '{"enabled": true}'
```

### Canary Releases
Gradually increase traffic percentage to modern services using the migration sliders in the dashboard or API calls.

### Kill Switch
Instantly revert all traffic to legacy systems:
```bash
curl -X POST http://localhost:4000/api/rollback
```

## 📚 Additional Resources

- **Documentation**: Refer to README.md for detailed documentation
- **Support**: Contact the development team for issues
- **Contributing**: See CONTRIBUTING.md for contribution guidelines