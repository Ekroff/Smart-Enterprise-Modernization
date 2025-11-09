import sequelize from '../config/database';
import { RouteRule, initializeRouteRule } from './RouteRule';
import { MigrationSession, initializeMigrationSession } from './MigrationSession';
import { ServiceMapping, initializeServiceMapping } from './ServiceMapping';

// Initialize all models
initializeRouteRule(sequelize);
initializeMigrationSession(sequelize);
initializeServiceMapping(sequelize);

// Define associations
// RouteRule.hasMany(ServiceMapping, {
//   foreignKey: 'routeRuleId',
//   as: 'serviceMappings'
// });

// ServiceMapping.belongsTo(RouteRule, {
//   foreignKey: 'routeRuleId',
//   as: 'routeRule'
// });

// Sync all models with database
sequelize.sync({ alter: true })
  .then(() => {
    console.log('Database & tables created!');
  })
  .catch((err) => {
    console.error('Error creating database tables:', err);
  });

export {
  RouteRule,
  MigrationSession,
  ServiceMapping
};