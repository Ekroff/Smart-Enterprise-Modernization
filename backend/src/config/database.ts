import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// PostgreSQL connection
const sequelize = new Sequelize(
  process.env.DB_NAME_POSTGRES || 'modern_db',
  process.env.DB_USER_POSTGRES || 'modern_user',
  process.env.DB_PASSWORD_POSTGRES || 'modern_password',
  {
    host: process.env.DB_HOST_POSTGRES || 'localhost',
    port: parseInt(process.env.DB_PORT_POSTGRES || '5432'),
    dialect: 'postgres',
    logging: false, // Set to console.log to see SQL queries
  }
);

export default sequelize;