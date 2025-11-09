@echo off
echo Testing Dynamic Routing Functionality

echo Testing /api/products route (should go to modern service)...
for /L %%i in (1,1,5) do (
  echo Request %%i:
  curl -s -w "\nHTTP Code: %%{http_code}\n" http://localhost:8080/api/products
  echo ------------------------
)

echo Testing /api/test route (should go to legacy service)...
curl -s -w "\nHTTP Code: %%{http_code}\n" http://localhost:8080/api/test
echo ------------------------

echo Testing health check...
curl -s http://localhost/health
echo.

echo Testing status endpoint...
curl -s http://localhost/status
echo.

echo Dynamic routing tests completed!