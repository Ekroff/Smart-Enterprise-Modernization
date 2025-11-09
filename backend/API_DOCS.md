# Smart Enterprise Modernization Platform API

## Base URL
```
http://localhost:3001/api
```

## Routes

### Add/Update Route Rule
```
POST /routes
```

**Request Body:**
```json
{
  "endpoint": "/api/users",
  "legacy_target": "user-service-v1",
  "new_target": "user-service-v2",
  "percent": 50,
  "status": "active"
}
```

**Response:**
```json
{
  "id": 1,
  "endpoint": "/api/users",
  "legacy_target": "user-service-v1",
  "new_target": "user-service-v2",
  "percent": 50,
  "status": "active"
}
```

### List All Active Routes
```
GET /routes
```

**Response:**
```json
[
  {
    "id": 1,
    "endpoint": "/api/users",
    "legacy_target": "user-service-v1",
    "new_target": "user-service-v2",
    "percent": 50,
    "status": "active"
  }
]
```

### Rollback All Routes to Legacy
```
POST /rollback
```

**Response:**
```json
{
  "message": "All routes rolled back to legacy"
}
```

### Enable/Disable Shadow Mode
```
POST /shadow-toggle
```

**Request Body (optional):**
```json
{
  "enabled": true
}
```

**Response:**
```json
{
  "message": "Shadow mode enabled",
  "shadowModeEnabled": true
}
```

### Get Metrics
```
GET /metrics
```

**Response:**
```json
{
  "error_percentage": 2.4,
  "latency_ms": 142,
  "status": "operational"
}
```

## Entities

### RouteRule
- `id` (integer): Unique identifier
- `endpoint` (string): API endpoint path
- `legacy_target` (string): Legacy service target
- `new_target` (string): New service target
- `percent` (integer): Traffic percentage to new service (0-100)
- `status` (string): Route status (active, inactive, rollback)

### MigrationSession
- `id` (integer): Unique identifier
- `module` (string): Module being migrated
- `status` (string): Migration status (pending, in-progress, completed)
- `created_at` (date): Timestamp of creation

### ServiceMapping
- `id` (integer): Unique identifier
- `old_service` (string): Legacy service name
- `new_service` (string): New service name
- `route` (string): Associated route