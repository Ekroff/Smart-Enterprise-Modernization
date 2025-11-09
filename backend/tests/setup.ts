// Setup file for Jest tests
// This file runs before each test file

// Mock environment variables
process.env.NODE_ENV = 'test';
process.env.PORT = '3001';
process.env.DB_HOST_MYSQL = 'localhost';
process.env.DB_USER_MYSQL = 'test';
process.env.DB_PASSWORD_MYSQL = 'test';
process.env.DB_NAME_MYSQL = 'test';
process.env.DB_HOST_POSTGRES = 'localhost';
process.env.DB_USER_POSTGRES = 'test';
process.env.DB_PASSWORD_POSTGRES = 'test';
process.env.DB_NAME_POSTGRES = 'test';

// Mock console.error to reduce test output noise
console.error = jest.fn();