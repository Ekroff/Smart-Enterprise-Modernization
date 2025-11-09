# AI Code Seam Analyzer API

## Overview

The AI Code Seam Analyzer is a component of the Smart Enterprise Modernization Platform that analyzes legacy codebases (Java/COBOL) to identify potential module boundaries and recommend microservice extraction candidates.

## API Endpoints

### Analyze Codebase

**POST** `/api/analyzer/analyze`

Analyze a codebase and generate modularization recommendations.

#### Request Body
```json
{
  "files": [
    {
      "path": "string",
      "language": "java|cobol",
      "content": "string"
    }
  ]
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "boundaries": [
      {
        "name": "string",
        "files": ["string"],
        "dependencies": [
          {
            "from": "string",
            "to": "string",
            "type": "import|call|inheritance|reference"
          }
        ],
        "metrics": {
          "coupling": 0.0-1.0,
          "cohesion": 0.0-1.0,
          "complexity": 0.0-1.0,
          "size": "number"
        }
      }
    ],
    "recommendations": [
      {
        "boundary": "string",
        "priority": 1-10,
        "reason": "string"
      }
    ]
  }
}
```

### Get Configuration

**GET** `/api/analyzer/config`

Retrieve the current analyzer configuration.

#### Response
```json
{
  "success": true,
  "data": {
    "supportedLanguages": ["java", "cobol"],
    "thresholds": {
      "highCoupling": 0.7,
      "lowCohesion": 0.3,
      "complexity": 10
    },
    "weights": {
      "coupling": 0.3,
      "cohesion": 0.2,
      "complexity": 0.3,
      "size": 0.2
    }
  }
}
```

### Update Configuration

**PUT** `/api/analyzer/config`

Update the analyzer configuration.

#### Request Body
```json
{
  "thresholds": {
    "highCoupling": 0.0-1.0,
    "lowCohesion": 0.0-1.0,
    "complexity": number
  },
  "weights": {
    "coupling": 0.0-1.0,
    "cohesion": 0.0-1.0,
    "complexity": 0.0-1.0,
    "size": 0.0-1.0
  }
}
```

#### Response
```json
{
  "success": true,
  "message": "Configuration updated successfully"
}
```

## Usage Examples

### Analyze a Java Codebase
```bash
curl -X POST http://localhost:4000/api/analyzer/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "files": [
      {
        "path": "com/example/user/UserService.java",
        "language": "java",
        "content": "package com.example.user; ..."
      }
    ]
  }'
```

### Get Current Configuration
```bash
curl http://localhost:4000/api/analyzer/config
```

### Update Configuration
```bash
curl -X PUT http://localhost:4000/api/analyzer/config \
  -H "Content-Type: application/json" \
  -d '{
    "thresholds": {
      "highCoupling": 0.8
    }
  }'
```

## Analysis Metrics

The analyzer calculates several metrics to determine modularization recommendations:

1. **Coupling**: Degree of interdependence between modules (0-1 scale)
2. **Cohesion**: Degree to which elements belong together within a module (0-1 scale)
3. **Complexity**: Measure of structural complexity (0-1 scale)
4. **Size**: Number of files in a boundary

## Priority Calculation

Recommendation priorities are calculated using weighted metrics:
```
Priority = (coupling × couplingWeight) + 
           ((1 - cohesion) × cohesionWeight) + 
           (complexity × complexityWeight) + 
           ((size / 100) × sizeWeight)
```

## Supported Languages

- Java (imports, method calls, inheritance)
- COBOL (CALL statements, COPY statements)