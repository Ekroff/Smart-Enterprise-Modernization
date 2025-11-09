# Smart Enterprise Modernization Platform - Backend

Node.js Express backend for the Smart Enterprise Modernization Platform.

## Features

- REST API for managing route rules, migration sessions, and service mappings
- PostgreSQL database integration with Sequelize ORM
- Unit tests with Jest
- Docker containerization
- API documentation

## Prerequisites

- Node.js 16+
- PostgreSQL database
- Docker (for containerization)

## Installation

```bash
npm install
```

## Development

```bash
# Build TypeScript
npm run build

# Start development server
npm run dev

# Run tests
npm test
```

## Docker

```bash
# Build Docker image
docker build -t sem-backend .

# Run container
docker run -p 3001:3001 sem-backend
```

## API Endpoints

### Route Management
- `POST /api/routes` - Add/Update route rule
- `GET /api/routes` - List all active routes

### Migration Control
- `POST /api/rollback` - Roll back all routes to legacy
- `POST /api/shadow-toggle` - Enable/disable shadow mode

### Monitoring
- `GET /api/metrics` - Get system metrics

## Database Models

### RouteRule
- `id`: Unique identifier
- `endpoint`: API endpoint path
- `legacy_target`: Legacy service target
- `new_target`: New service target
- `percent`: Traffic percentage to new service (0-100)
- `status`: Route status (active, inactive, rollback)

### MigrationSession
- `id`: Unique identifier
- `module`: Module being migrated
- `status`: Migration status (pending, in-progress, completed)
- `created_at`: Timestamp of creation

### ServiceMapping
- `id`: Unique identifier
- `old_service`: Legacy service name
- `new_service`: New service name
- `route`: Associated route

## Testing

Run the test suite with:
```bash
npm test
```

Or use the test scripts:
```bash
# Linux/Mac
./test-api.sh

# Windows
test-api.bat
```