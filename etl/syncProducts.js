const dotenv = require('dotenv');
const mysql = require('mysql2/promise');
const { Client } = require('pg');

// Load environment variables
dotenv.config();

// MySQL connection configuration (legacy database)
const mysqlConfig = {
  host: process.env.SOURCE_DB_HOST || 'localhost',
  port: process.env.SOURCE_DB_PORT || 3306,
  user: process.env.SOURCE_DB_USER || 'root',
  password: process.env.SOURCE_DB_PASSWORD || 'password',
  database: process.env.SOURCE_DB_NAME || 'legacy_db'
};

// PostgreSQL connection configuration (modern database)
const pgConfig = {
  host: process.env.TARGET_DB_HOST || 'localhost',
  port: process.env.TARGET_DB_PORT || 5432,
  user: process.env.TARGET_DB_USER || 'postgres',
  password: process.env.TARGET_DB_PASSWORD || 'password',
  database: process.env.TARGET_DB_NAME || 'modern_db'
};

async function syncProducts() {
  let mysqlConnection;
  let pgClient;
  
  try {
    console.log('🚀 Starting Product ETL sync process...');
    
    // Connect to MySQL (legacy)
    console.log('🔗 Connecting to MySQL (legacy database)...');
    mysqlConnection = await mysql.createConnection(mysqlConfig);
    console.log('✅ Connected to MySQL');
    
    // Connect to PostgreSQL (modern)
    console.log('🔗 Connecting to PostgreSQL (modern database)...');
    pgClient = new Client(pgConfig);
    await pgClient.connect();
    console.log('✅ Connected to PostgreSQL');
    
    // Extract: SELECT * FROM legacy.products
    console.log('📥 Extracting products from legacy database...');
    const [legacyProducts] = await mysqlConnection.execute('SELECT id, name, price, category FROM products');
    console.log(`✅ Extracted ${legacyProducts.length} products from legacy database`);
    
    // Transform: Map columns (already mapped in SELECT query)
    console.log('🔄 Transforming product data...');
    const transformedProducts = legacyProducts.map(product => ({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category
    }));
    console.log(`✅ Transformed ${transformedProducts.length} products`);
    
    // Load: UPSERT into modern.products
    console.log('📤 Loading products into modern database...');
    let syncCount = 0;
    
    for (const product of transformedProducts) {
      try {
        // UPSERT query using PostgreSQL ON CONFLICT
        const query = `
          INSERT INTO products (id, name, price, category)
          VALUES ($1, $2, $3, $4)
          ON CONFLICT (id) 
          DO UPDATE SET 
            name = EXCLUDED.name,
            price = EXCLUDED.price,
            category = EXCLUDED.category
        `;
        
        await pgClient.query(query, [
          product.id,
          product.name,
          product.price,
          product.category
        ]);
        
        syncCount++;
      } catch (error) {
        console.error(`❌ Error loading product ID ${product.id}:`, error.message);
      }
    }
    
    console.log(`✅ Loaded ${syncCount} products into modern database`);
    
    // Log: # of records synced
    console.log(`📊 ETL Summary:
       - Extracted: ${legacyProducts.length} products
       - Transformed: ${transformedProducts.length} products
       - Loaded: ${syncCount} products
       - Success Rate: ${syncCount > 0 ? Math.round((syncCount / legacyProducts.length) * 100) : 0}%`);
    
  } catch (error) {
    console.error('❌ Error during ETL process:', error);
    process.exit(1);
  } finally {
    // Close connections
    if (mysqlConnection) {
      await mysqlConnection.end();
      console.log('🔒 MySQL connection closed');
    }
    
    if (pgClient) {
      await pgClient.end();
      console.log('🔒 PostgreSQL connection closed');
    }
  }
}

// Run the sync process if this script is executed directly
if (require.main === module) {
  syncProducts();
}

module.exports = { syncProducts };