# Docker Compose Implementation for Smart Enterprise Modernization Platform

## Services Configuration

### 1. Proxy Service
- **Base Image**: openresty/openresty:alpine
- **Port Mapping**: 8080:8080 (matches requirement), also exposes 80 and 8081
- **Volume Mounts**: ./proxy/routes.json:/etc/nginx/conf.d/routes.json
- **Health Check**: `curl -f http://localhost:8080/health`
- **Dependencies**: backend (healthy), frontend (healthy)

### 2. Backend Service
- **Base Image**: node:18-alpine
- **Port Mapping**: 4000:3001 (matches requirement)
- **Environment Variables**: Database connection details for MySQL and PostgreSQL
- **Health Check**: `wget --quiet --tries=1 --spider http://localhost:3001/health`
- **Dependencies**: mysql (healthy), postgres (healthy)

### 3. Frontend Service
- **Base Image**: node:18-alpine
- **Port Mapping**: 3000:3000 (matches requirement)
- **Environment Variables**: REACT_APP_API_URL=http://localhost:4000
- **Health Check**: `wget --quiet --tries=1 --spider http://localhost:3000`
- **Dependencies**: backend (healthy)

### 4. MySQL (Legacy) Service
- **Base Image**: mysql:8.0
- **Port Mapping**: 3306:3306
- **Environment Variables**: Database credentials
- **Volume Mounts**: 
  - mysql_data:/var/lib/mysql (persistence)
  - ./databases/mysql/init:/docker-entrypoint-initdb.d (initialization scripts)
- **Health Check**: `mysqladmin ping -h localhost`

### 5. PostgreSQL (Modern) Service
- **Base Image**: postgres:13
- **Port Mapping**: 5432:5432
- **Environment Variables**: Database credentials
- **Volume Mounts**: 
  - postgres_data:/var/lib/postgresql/data (persistence)
  - ./databases/postgres/init:/docker-entrypoint-initdb.d (initialization scripts)
- **Health Check**: `pg_isready -U modern_user -d modern_db`

### 6. ETL Service
- **Base Image**: node:18-alpine
- **Environment Variables**: Source and target database connection details
- **Health Check**: `node --version`
- **Dependencies**: mysql (healthy), postgres (healthy)

## Network Configuration

### Bridge Network
- **Name**: sem_network
- **Driver**: bridge
- **Purpose**: Isolates all services in a dedicated network for secure communication

## Volume Configuration

### Persistent Volumes
- **mysql_data**: Persists MySQL database data
- **postgres_data**: Persists PostgreSQL database data

## Dockerfile Updates

### Proxy Dockerfile
- Added `curl` installation for health checks
- Maintains existing OpenResty configuration

### Backend Dockerfile
- Added `wget` installation for health checks
- Maintains existing Node.js configuration

### Frontend Dockerfile
- Added `wget` installation for health checks
- Maintains existing React build configuration

### ETL Dockerfile
- Added `curl` installation for health checks
- Maintains existing Node.js configuration

## Health Checks

All services include health checks with appropriate intervals, timeouts, and retry counts:
- **Database Services**: Native database health check commands
- **Application Services**: HTTP endpoint checks
- **ETL Service**: Simple version check

## Port Mappings Summary

| Service | Host Port | Container Port | Requirement Match |
|---------|-----------|----------------|-------------------|
| Frontend | 3000 | 3000 | ✅ |
| Backend | 4000 | 3001 | ✅ |
| Proxy | 8080 | 8080 | ✅ |
| MySQL | 3306 | 3306 | - |
| PostgreSQL | 5432 | 5432 | - |

## Service Dependencies

Health check dependencies ensure services start in the correct order:
1. Databases start first and must be healthy
2. Backend waits for databases to be healthy
3. Frontend waits for backend to be healthy
4. Proxy waits for backend and frontend to be healthy
5. ETL waits for databases to be healthy

## Usage

To start all services:
```bash
docker-compose up -d
```

To check service status:
```bash
docker-compose ps
```

To view logs:
```bash
docker-compose logs <service_name>
```

To stop all services:
```bash
docker-compose down
```