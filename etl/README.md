# Smart Enterprise Modernization Platform - ETL

Node.js ETL scripts for synchronizing data between legacy MySQL and modern PostgreSQL databases.

## Features

- Extract data from legacy MySQL database
- Transform data to match modern schema
- Load data into modern PostgreSQL database
- UPSERT operations to avoid duplicates
- Detailed logging of sync process

## Scripts

### Product Data Sync
```bash
# Run product data sync
node syncProducts.js

# Or using npm script
npm run sync-products
```

### General Sync
```bash
# Run general sync process
node sync.js

# Or using npm script
npm run sync
```

## Environment Variables

The ETL process uses the following environment variables:

- `SOURCE_DB_HOST` - MySQL host (default: localhost)
- `SOURCE_DB_PORT` - MySQL port (default: 3306)
- `SOURCE_DB_USER` - MySQL user (default: root)
- `SOURCE_DB_PASSWORD` - MySQL password (default: password)
- `SOURCE_DB_NAME` - MySQL database name (default: legacy_db)
- `TARGET_DB_HOST` - PostgreSQL host (default: localhost)
- `TARGET_DB_PORT` - PostgreSQL port (default: 5432)
- `TARGET_DB_USER` - PostgreSQL user (default: postgres)
- `TARGET_DB_PASSWORD` - PostgreSQL password (default: password)
- `TARGET_DB_NAME` - PostgreSQL database name (default: modern_db)

## Process

### Product Data Sync (syncProducts.js)

1. **Extract**: SELECT * FROM legacy.products
2. **Transform**: Map columns (id, name, price, category)
3. **Load**: UPSERT into modern.products
4. **Log**: Number of records synced

### Testing

```bash
# Test product sync
npm run test-sync-products
```

## Docker

The ETL service runs in a Docker container:

```bash
docker build -t sem-etl .
docker run sem-etl
```

## Database Schema

### Legacy MySQL (products table)
```sql
CREATE TABLE products (
    id INT PRIMARY KEY,
    name VARCHAR(255),
    price DECIMAL(10,2),
    category VARCHAR(100)
);
```

### Modern PostgreSQL (products table)
```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    price DECIMAL(10,2),
    category VARCHAR(100)
);
```