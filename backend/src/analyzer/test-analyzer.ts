import { CodeSeamAnalyzer, CodeFile } from './analyzer.service';

// Sample Java files for testing
const sampleFiles: CodeFile[] = [
  {
    path: 'com/example/user/UserService.java',
    language: 'java',
    content: `
package com.example.user;

import com.example.database.DatabaseConnection;
import com.example.util.Logger;

public class UserService {
    private DatabaseConnection db;
    private Logger logger;
    
    public UserService() {
        this.db = new DatabaseConnection();
        this.logger = new Logger();
    }
    
    public User getUser(int id) {
        logger.log("Fetching user " + id);
        return db.fetchUser(id);
    }
    
    public void saveUser(User user) {
        logger.log("Saving user " + user.getId());
        db.saveUser(user);
    }
}
`,
    size: 20
  },
  {
    path: 'com/example/order/OrderService.java',
    language: 'java',
    content: `
package com.example.order;

import com.example.database.DatabaseConnection;
import com.example.user.UserService;
import com.example.util.Logger;

public class OrderService {
    private DatabaseConnection db;
    private UserService userService;
    private Logger logger;
    
    public OrderService() {
        this.db = new DatabaseConnection();
        this.userService = new UserService();
        this.logger = new Logger();
    }
    
    public Order getOrder(int id) {
        logger.log("Fetching order " + id);
        return db.fetchOrder(id);
    }
    
    public void saveOrder(Order order) {
        logger.log("Saving order " + order.getId());
        db.saveOrder(order);
    }
    
    public void processOrder(int orderId, int userId) {
        Order order = getOrder(orderId);
        User user = userService.getUser(userId);
        // Process order logic
    }
}
`,
    size: 25
  },
  {
    path: 'com/example/database/DatabaseConnection.java',
    language: 'java',
    content: `
package com.example.database;

import com.example.util.Logger;

public class DatabaseConnection {
    private Logger logger;
    
    public DatabaseConnection() {
        this.logger = new Logger();
    }
    
    public User fetchUser(int id) {
        logger.log("Fetching user from DB: " + id);
        // Database logic
        return new User();
    }
    
    public void saveUser(User user) {
        logger.log("Saving user to DB: " + user.getId());
        // Database logic
    }
    
    public Order fetchOrder(int id) {
        logger.log("Fetching order from DB: " + id);
        // Database logic
        return new Order();
    }
    
    public void saveOrder(Order order) {
        logger.log("Saving order to DB: " + order.getId());
        // Database logic
    }
}
`,
    size: 30
  },
  {
    path: 'com/example/util/Logger.java',
    language: 'java',
    content: `
package com.example.util;

public class Logger {
    public void log(String message) {
        System.out.println("[LOG] " + message);
    }
}
`,
    size: 10
  }
];

// Run the analyzer
const analyzer = new CodeSeamAnalyzer();
const result = analyzer.analyze(sampleFiles);

console.log('=== AI Code Seam Analysis Results ===');
console.log(JSON.stringify(result, null, 2));