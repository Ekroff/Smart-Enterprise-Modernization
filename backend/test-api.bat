@echo off
echo Testing Smart Enterprise Modernization Platform API

echo Testing base endpoint...
curl -X GET http://localhost:3001/ -H "Content-Type: application/json"
echo.

echo Testing adding a route...
curl -X POST http://localhost:3001/api/routes ^
  -H "Content-Type: application/json" ^
  -d "{\"endpoint\": \"/api/test\",\"legacy_target\": \"test-service-v1\",\"new_target\": \"test-service-v2\",\"percent\": 50}"
echo.

echo Testing listing routes...
curl -X GET http://localhost:3001/api/routes
echo.

echo Testing rollback...
curl -X POST http://localhost:3001/api/rollback
echo.

echo Testing shadow mode toggle...
curl -X POST http://localhost:3001/api/shadow-toggle ^
  -H "Content-Type: application/json" ^
  -d "{\"enabled\": true}"
echo.

echo Testing metrics...
curl -X GET http://localhost:3001/api/metrics
echo.

echo API tests completed!