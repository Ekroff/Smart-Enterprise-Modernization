const { syncProducts } = require('./syncProducts');

// Test the syncProducts function
async function testSync() {
  console.log('🧪 Testing Product ETL sync process...');
  
  try {
    await syncProducts();
    console.log('✅ Product ETL sync test completed successfully');
  } catch (error) {
    console.error('❌ Product ETL sync test failed:', error);
    process.exit(1);
  }
}

// Run the test if this script is executed directly
if (require.main === module) {
  testSync();
}