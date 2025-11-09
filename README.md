# Smart Enterprise Modernization Platform

An intelligent platform for modernizing legacy systems via a dynamic facade and control plane UI.

## 📋 Overview

The Smart Enterprise Modernization Platform is a comprehensive solution for migrating legacy systems to modern microservices architecture. It provides a dynamic facade that intelligently routes traffic between legacy and new services, enabling safe, controlled migration with features like shadow mode testing, canary releases, and instant rollback capabilities.

The platform consists of a React dashboard for monitoring and control, a Node.js backend for API management, an NGINX proxy for intelligent routing, and synchronized databases for data consistency.

## 🏗️ Architecture

```
                    ┌─────────────────┐
                    │   Dashboard     │
                    │   (React UI)    │
                    └─────────┬───────┘
                              │
                    ┌─────────▼───────┐
                    │    Backend      │
                    │  (Node.js API)  │
                    └─────────┬───────┘
                              │
         ┌────────────────────┼────────────────────┐
         │                    │                    │
┌────────▼──────┐   ┌─────────▼────────┐  ┌────────▼────────┐
│   Proxy       │   │     ETL          │  │   Databases     │
│ (NGINX/OpenResty) │ (Data Sync)    │  │ MySQL/PostgreSQL│
└────────┬──────┘   └──────────────────┘  └─────────────────┘
         │
┌────────▼──────────────────────────────────────────────────┐
│ Legacy Services              Modern Services              │
│ (Monolith)                   (Microservices)             │
└───────────────────────────────────────────────────────────┘
```

## 🚀 Local Setup

```bash
# Clone the repository
git clone <repo-url>
cd smart-enterprise-modernization

# Run setup script
./setup.sh

# Or manually start with Docker
docker-compose up --build
```

The platform will be available at:
- **Dashboard**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **Proxy**: http://localhost:8080

## 🔍 Test Routes

```bash
# Test basic routes
curl http://localhost:4000/api/routes
curl http://localhost:4000/api/migrations
curl http://localhost:4000/api/mappings

# Test proxy endpoints
curl http://localhost:8080/api/products
curl http://localhost:8080/api/users
curl http://localhost:8080/api/orders

# Test health endpoints
curl http://localhost:4000/api/health
curl http://localhost:8080/health

# Test proxy status
curl http://localhost:8080/status

# Test dynamic routing (should route based on percentage)
for i in {1..10}; do curl -s http://localhost:8080/api/products; echo; done
```

## 🖥️ Dashboard Access

**URL**: http://localhost:3000

The dashboard provides:
- Migration percentage sliders per endpoint
- Real-time metrics visualization
- Kill switch for instant rollback
- Shadow mode toggle
- Route management interface

## 🛠️ Troubleshooting

### Proxy Configuration Reload
If routing rules aren't updating:
```bash
# Trigger proxy configuration reload
curl -X POST http://localhost:8080/reload-config

# Or from backend
curl -X POST http://localhost:4000/api/proxy/reload
```

### Database Synchronization
To manually trigger ETL sync:
```bash
# Run ETL process
docker-compose exec etl node syncProducts.js

# Or check ETL logs
docker-compose logs etl
```

### Shadow Mode Toggle
Enable/disable shadow mode:
```bash
# Enable shadow mode
curl -X POST http://localhost:4000/api/shadow-toggle -H "Content-Type: application/json" -d '{"enabled": true}'

# Disable shadow mode
curl -X POST http://localhost:4000/api/shadow-toggle -H "Content-Type: application/json" -d '{"enabled": false}'

# Toggle shadow mode
curl -X POST http://localhost:4000/api/shadow-toggle
```

### Common Issues
1. **Services not starting**: Check Docker logs with `docker-compose logs <service>`
2. **Database connection errors**: Verify database credentials in docker-compose.yml
3. **Proxy routing issues**: Ensure routes.json is properly configured
4. **Frontend not loading**: Check that backend API is accessible at http://localhost:4000

## ☁️ Deployment to Vercel (Frontend)

### Prerequisites
1. Vercel account (https://vercel.com)
2. Vercel CLI: `npm install -g vercel`

### Deployment Steps
```bash
# Navigate to frontend directory
cd frontend

# Login to Vercel
vercel login

# Deploy to Vercel
vercel

# For production deployment
vercel --prod
```

### Environment Variables for Vercel
Set these in your Vercel project settings:
```
REACT_APP_API_URL=https://your-backend-domain.com
```

### Custom Domain (Optional)
1. Add domain in Vercel dashboard
2. Update DNS records as instructed
3. Wait for SSL certificate provisioning

### CI/CD with GitHub
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`
3. Vercel will automatically deploy on pushes to main branch

## 🧩 Components

- **Proxy**: NGINX acting as intelligent router between legacy monolith & new microservices
- **Backend**: Node.js (Express) REST API to manage routing rules, migration sessions, and service mappings
- **Frontend**: React + Tailwind dashboard for controlling migration % sliders, viewing metrics, and rollback
- **Database**: PostgreSQL (modern system data) + MySQL (legacy mock)

## 🚀 Features

- **Shadow Mode**: Proxy mirrors live traffic to both legacy and new services
- **Canary Mode**: Gradual routing (0–100%) per endpoint
- **Kill Switch**: Instantly revert all traffic to legacy
- **Dockerized setup** for all services

## 📁 Project Structure

```
.
├── backend/           # Node.js Express API
├── frontend/          # React + Tailwind Dashboard
├── proxy/             # NGINX Configuration
├── databases/         # Database configurations
├── etl/               # Data synchronization scripts
├── docker-compose.yml # Orchestration
└── setup.sh          # Setup script
```

## 🧪 Testing

```bash
# Test API endpoints
curl http://localhost:4000/api/routes
curl http://localhost:4000/api/migrations
curl http://localhost:4000/api/mappings

# Run backend tests
cd backend
npm test

# Run frontend tests
cd frontend
npm test

# Run E2E tests
cd frontend
npm run test:e2e
```

## 📚 API Endpoints

- `GET /api/routes` - Get all routing rules
- `POST /api/routes` - Create new routing rule
- `PUT /api/routes/:id` - Update routing rule
- `DELETE /api/routes/:id` - Delete routing rule
- `GET /api/migrations` - Get migration sessions
- `POST /api/migrations` - Start new migration session
- `GET /api/mappings` - Get service mappings
- `POST /api/mappings` - Create new service mapping
- `POST /api/rollback` - Rollback all routes to legacy
- `POST /api/shadow-toggle` - Toggle shadow mode
- `GET /api/metrics` - Get system metrics
- `GET /api/health` - Health check endpoint

## 🔄 ETL Process

The ETL script synchronizes data between legacy MySQL and modern PostgreSQL databases.

## 📊 Dashboard Features

- Migration percentage sliders per endpoint
- Real-time metrics visualization
- Kill switch for instant rollback
- Shadow mode toggle

## 🐳 Docker Services

- `proxy`: NGINX proxy service (port 8080)
- `frontend`: React dashboard (port 3000)
- `backend`: Node.js API (port 4000)
- `mysql`: Legacy MySQL database (port 3306)
- `postgres`: Modern PostgreSQL database (port 5432)
- `etl`: Data synchronization service

## 🔧 Configuration

All services are configured through environment variables in the docker-compose.yml file.

## 🔄 Migration Process

1. **Shadow Mode**: Traffic is mirrored to both legacy and modern services for testing
2. **Canary Release**: Gradually increase traffic percentage to modern services
3. **Full Cutover**: 100% traffic routed to modern services
4. **Rollback**: Use kill switch to instantly revert to legacy system

## 📈 Monitoring

The dashboard provides real-time metrics and visualizations for monitoring the migration progress.