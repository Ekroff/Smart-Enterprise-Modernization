@echo off
echo Testing Smart Enterprise Modernization Platform Proxy

echo Testing health endpoint...
curl -X GET http://localhost/health
echo.

echo Testing status endpoint...
curl -X GET http://localhost/status
echo.

echo Testing reload config endpoint...
curl -X POST http://localhost/reload-config
echo.

echo Testing dynamic routing on port 8080...
curl -X GET http://localhost:8080/api/products
echo.

echo Testing default route...
curl -X GET http://localhost:8080/api/test
echo.

echo Proxy tests completed!