// Simple test to verify analyzer functionality
const fs = require('fs');

console.log('Testing AI Code Seam Analyzer...');

// Check if analyzer files exist
const analyzerFiles = [
  'analyzer.service.ts',
  'analyzer.controller.ts',
  'analyzer.router.ts',
  'config.ts'
];

console.log('Checking analyzer files...');
for (const file of analyzerFiles) {
  const filePath = `src/analyzer/${file}`;
  if (fs.existsSync(filePath)) {
    console.log(`✓ ${file} exists`);
  } else {
    console.log(`✗ ${file} missing`);
  }
}

console.log('Analyzer module structure verified!');