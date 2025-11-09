const dotenv = require('dotenv');
const mysql = require('mysql2/promise');
const { Client } = require('pg');

// Load environment variables
dotenv.config();

// MySQL connection configuration
const mysqlConfig = {
  host: process.env.SOURCE_DB_HOST || 'localhost',
  port: process.env.SOURCE_DB_PORT || 3306,
  user: process.env.SOURCE_DB_USER || 'root',
  password: process.env.SOURCE_DB_PASSWORD || 'password',
  database: process.env.SOURCE_DB_NAME || 'legacy_db'
};

// PostgreSQL connection configuration
const pgConfig = {
  host: process.env.TARGET_DB_HOST || 'localhost',
  port: process.env.TARGET_DB_PORT || 5432,
  user: process.env.TARGET_DB_USER || 'postgres',
  password: process.env.TARGET_DB_PASSWORD || 'password',
  database: process.env.TARGET_DB_NAME || 'modern_db'
};

// Function to sync data between databases
async function syncData() {
  let mysqlConnection;
  let pgClient;
  
  try {
    // Connect to MySQL
    console.log('Connecting to MySQL...');
    mysqlConnection = await mysql.createConnection(mysqlConfig);
    console.log('Connected to MySQL');
    
    // Connect to PostgreSQL
    console.log('Connecting to PostgreSQL...');
    pgClient = new Client(pgConfig);
    await pgClient.connect();
    console.log('Connected to PostgreSQL');
    
    // Example: Sync users table
    await syncUsers(mysqlConnection, pgClient);
    
    // Example: Sync products table
    await syncProducts(mysqlConnection, pgClient);
    
    // Example: Sync orders table
    await syncOrders(mysqlConnection, pgClient);
    
    console.log('Data synchronization completed successfully');
  } catch (error) {
    console.error('Error during data synchronization:', error);
  } finally {
    // Close connections
    if (mysqlConnection) {
      await mysqlConnection.end();
      console.log('MySQL connection closed');
    }
    
    if (pgClient) {
      await pgClient.end();
      console.log('PostgreSQL connection closed');
    }
  }
}

// Sync users table
async function syncUsers(mysqlConnection, pgClient) {
  console.log('Syncing users table...');
  
  // Fetch users from MySQL
  const [mysqlUsers] = await mysqlConnection.execute('SELECT * FROM users');
  console.log(`Found ${mysqlUsers.length} users in MySQL`);
  
  // Insert/update users in PostgreSQL
  for (const user of mysqlUsers) {
    const query = `
      INSERT INTO users (id, name, email, created_at)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (id) 
      DO UPDATE SET 
        name = EXCLUDED.name,
        email = EXCLUDED.email,
        created_at = EXCLUDED.created_at
    `;
    
    await pgClient.query(query, [
      user.id,
      user.name,
      user.email,
      user.created_at
    ]);
  }
  
  console.log('Users table synced successfully');
}

// Sync products table
async function syncProducts(mysqlConnection, pgClient) {
  console.log('Syncing products table...');
  
  // Fetch products from MySQL
  const [mysqlProducts] = await mysqlConnection.execute('SELECT * FROM products');
  console.log(`Found ${mysqlProducts.length} products in MySQL`);
  
  // Insert/update products in PostgreSQL
  for (const product of mysqlProducts) {
    const query = `
      INSERT INTO products (id, name, price, description, created_at)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (id) 
      DO UPDATE SET 
        name = EXCLUDED.name,
        price = EXCLUDED.price,
        description = EXCLUDED.description,
        created_at = EXCLUDED.created_at
    `;
    
    await pgClient.query(query, [
      product.id,
      product.name,
      product.price,
      product.description,
      product.created_at
    ]);
  }
  
  console.log('Products table synced successfully');
}

// Sync orders table
async function syncOrders(mysqlConnection, pgClient) {
  console.log('Syncing orders table...');
  
  // Fetch orders from MySQL
  const [mysqlOrders] = await mysqlConnection.execute('SELECT * FROM orders');
  console.log(`Found ${mysqlOrders.length} orders in MySQL`);
  
  // Insert/update orders in PostgreSQL
  for (const order of mysqlOrders) {
    const query = `
      INSERT INTO orders (id, user_id, product_id, quantity, total_price, created_at)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (id) 
      DO UPDATE SET 
        user_id = EXCLUDED.user_id,
        product_id = EXCLUDED.product_id,
        quantity = EXCLUDED.quantity,
        total_price = EXCLUDED.total_price,
        created_at = EXCLUDED.created_at
    `;
    
    await pgClient.query(query, [
      order.id,
      order.user_id,
      order.product_id,
      order.quantity,
      order.total_price,
      order.created_at
    ]);
  }
  
  console.log('Orders table synced successfully');
}

// Run the sync process
syncData();