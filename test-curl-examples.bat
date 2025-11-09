@echo off
echo Testing curl examples from README...

echo Testing basic routes...
curl -s http://localhost:4000/api/routes
echo.

curl -s http://localhost:4000/api/migrations
echo.

curl -s http://localhost:4000/api/mappings
echo.

echo Testing proxy endpoints...
curl -s http://localhost:8080/api/products
echo.

curl -s http://localhost:8080/api/users
echo.

curl -s http://localhost:8080/api/orders
echo.

echo Testing health endpoints...
curl -s http://localhost:4000/api/health
echo.

curl -s http://localhost:8080/health
echo.

echo Testing proxy status...
curl -s http://localhost:8080/status
echo.

echo Test script completed!