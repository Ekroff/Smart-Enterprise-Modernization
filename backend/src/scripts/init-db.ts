import { RouteRule } from '../models/RouteRule';
import { MigrationSession } from '../models/MigrationSession';
import { ServiceMapping } from '../models/ServiceMapping';
import sequelize from '../config/database';

async function initializeDatabase() {
  try {
    // Sync all models with database
    await sequelize.sync({ alter: true });
    console.log('✅ Database tables created/updated successfully.');
    
    // Create some sample data if tables are empty
    const routeCount = await RouteRule.count();
    if (routeCount === 0) {
      await RouteRule.create({
        endpoint: '/api/users',
        legacy_target: 'user-service-v1',
        new_target: 'user-service-v2',
        percent: 50,
        status: 'active'
      });
      
      await RouteRule.create({
        endpoint: '/api/orders',
        legacy_target: 'order-service-v1',
        new_target: 'order-service-v2',
        percent: 30,
        status: 'active'
      });
      
      console.log('✅ Sample route rules created.');
    }
    
    const migrationCount = await MigrationSession.count();
    if (migrationCount === 0) {
      await MigrationSession.create({
        module: 'User Service',
        status: 'completed',
        created_at: new Date()
      });
      
      console.log('✅ Sample migration session created.');
    }
  } catch (error) {
    console.error('❌ Error initializing database:', error);
  } finally {
    await sequelize.close();
  }
}

initializeDatabase();