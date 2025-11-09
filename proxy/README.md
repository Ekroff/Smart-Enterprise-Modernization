# Smart Enterprise Modernization Platform - Proxy

NGINX proxy configuration for the Smart Enterprise Modernization Platform.

## Features

- Default route to legacy service
- Dynamic routes to new microservices
- API endpoint for backend to trigger config reload
- Shadow mode for mirroring requests
- Canary rollout via percentage-based routing
- Health check and status endpoints

## Ports

- Port 80: Main proxy with API endpoints
- Port 8080: Dynamic routing for canary deployments
- Port 8081: Shadow traffic mirroring

## Endpoints

### Health and Status
- `GET /health` - Health check endpoint
- `GET /status` - Proxy status information

### Configuration
- `POST /reload-config` - Trigger configuration reload (called by backend)

### Routing
- Port 8080 routes requests based on percentage configuration
- Port 8081 mirrors all traffic to both legacy and modern services

## Configuration

The proxy uses a JSON configuration file (`routes.json`) to determine routing rules:

```json
{
  "routes": [
    {
      "path": "/api/products",
      "legacy_target": "legacy_service",
      "modern_target": "modern_service",
      "percentage": 100,
      "shadow_mode": false
    }
  ]
}
```

## Testing

Run the test scripts:
```bash
# Linux/Mac
./test-proxy.sh

# Windows
test-proxy.bat
```

Or test manually:
```bash
# Test health endpoint
curl http://localhost/health

# Test status endpoint
curl http://localhost/status

# Test dynamic routing
curl http://localhost:8080/api/products

# Trigger config reload
curl -X POST http://localhost/reload-config
```

## Docker

The proxy runs in a Docker container with OpenResty (NGINX with Lua support):

```bash
docker build -t sem-proxy .
docker run -p 80:80 -p 8080:8080 -p 8081:8081 sem-proxy
```