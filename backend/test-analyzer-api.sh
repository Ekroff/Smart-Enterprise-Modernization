#!/bin/bash

echo "Testing AI Code Seam Analyzer API..."

echo "Analyzing sample codebase..."
curl -X POST http://localhost:4000/api/analyzer/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "files": [
      {
        "path": "com/example/user/UserService.java",
        "language": "java",
        "content": "package com.example.user; import com.example.database.DatabaseConnection; import com.example.util.Logger; public class UserService { private DatabaseConnection db; private Logger logger; public UserService() { this.db = new DatabaseConnection(); this.logger = new Logger(); } public User getUser(int id) { logger.log(\"Fetching user \" + id); return db.fetchUser(id); } public void saveUser(User user) { logger.log(\"Saving user \" + user.getId()); db.saveUser(user); } }"
      },
      {
        "path": "com/example/order/OrderService.java",
        "language": "java",
        "content": "package com.example.order; import com.example.database.DatabaseConnection; import com.example.user.UserService; import com.example.util.Logger; public class OrderService { private DatabaseConnection db; private UserService userService; private Logger logger; public OrderService() { this.db = new DatabaseConnection(); this.userService = new UserService(); this.logger = new Logger(); } public Order getOrder(int id) { logger.log(\"Fetching order \" + id); return db.fetchOrder(id); } public void saveOrder(Order order) { logger.log(\"Saving order \" + order.getId()); db.saveOrder(order); } public void processOrder(int orderId, int userId) { Order order = getOrder(orderId); User user = userService.getUser(userId); } }"
      }
    ]
  }'

echo ""
echo "Getting analyzer configuration..."
curl -s http://localhost:4000/api/analyzer/config

echo ""
echo "Test completed!"