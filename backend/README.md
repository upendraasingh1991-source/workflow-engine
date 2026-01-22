# Workflow Engine - Backend

A powerful workflow automation engine built with Node.js, TypeScript, Express, and MySQL.

## 🚀 Features

- ✅ RESTful API for workflow management
- ✅ HTTP webhook triggers with unique URLs
- ✅ Sequential step execution engine
- ✅ Support for Filter, Transform, and HTTP Request steps
- ✅ Workflow run tracking and persistence
- ✅ MySQL database with Sequelize ORM
- ✅ Full TypeScript support

## 📋 Prerequisites

- Node.js 18.x or higher
- MySQL 8.0 or higher
- npm or yarn

## 🔧 Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup MySQL Database
```sql
CREATE DATABASE workflow_engine;
```

### 3. Configure Environment Variables

Create a `.env` file in the backend root:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=workflow_engine
DB_USER=root
DB_PASSWORD=your_password_here

# Server Configuration
PORT=3001
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:5173
```

### 4. Run Development Server
```bash
npm run dev
```

Server will start on `http://localhost:3000`

### 5. Build for Production
```bash
npm run build
npm start
```

# ===============================
# Database Configuration
# ===============================
DB_HOST=your_database_host
DB_PORT=your_database_port
DB_NAME=your_database_name
DB_USER=your_database_username
DB_PASSWORD=your_database_password

# ===============================
# Server Configuration
# ===============================
PORT=3001                # your backend port number
NODE_ENV=development     # development | production

# ===============================
# CORS Configuration
# ===============================
FRONTEND_URL=http://localhost:5173  # your frontend URL


## 📚 API Endpoints

### Workflows

- `GET /api/v1/workflows` - List all workflows
- `GET /api/v1/workflows/:id` - Get workflow details
- `POST /api/v1/workflows` - Create new workflow
- `PUT /api/v1/workflows/:id` - Update workflow
- `DELETE /api/v1/workflows/:id` - Delete workflow

### Triggers

- `POST /api/v1/trigger/:path` - Trigger workflow execution

### Health Check

- `GET /health` - Check server status

## 🧪 Example Workflow
```json
{
  "name": "Slack Alert Workflow",
  "enabled": true,
  "steps": [
    {
      "type": "filter",
      "conditions": [
        { "path": "type", "op": "eq", "value": "lock.unlock" },
        { "path": "success", "op": "eq", "value": false }
      ]
    },
    {
      "type": "transform",
      "ops": [
        { "op": "default", "path": "actor_name", "value": "Unknown" },
        { "op": "template", "to": "message", "template": "Alert: {{type}} by {{actor_name}}" }
      ]
    },
    {
      "type": "http_request",
      "method": "POST",
      "url": "https://hooks.slack.com/services/YOUR/WEBHOOK/URL",
      "headers": { "Content-Type": "application/json" },
      "body": {
        "mode": "custom",
        "value": { "text": "{{message}}" }
      },
      "timeoutMs": 2000,
      "retries": 3
    }
  ]
}
```

## 🧩 Step Types

### 1. Filter Step
Gates execution based on conditions.
```json
{
  "type": "filter",
  "conditions": [
    { "path": "status", "op": "eq", "value": "active" }
  ]
}
```

**Supported Operators:** `eq`, `neq`

### 2. Transform Step
Manipulate data in the workflow context.
```json
{
  "type": "transform",
  "ops": [
    { "op": "default", "path": "name", "value": "Guest" },
    { "op": "template", "to": "greeting", "template": "Hello {{name}}" },
    { "op": "pick", "paths": ["id", "name", "email"] }
  ]
}
```

**Supported Operations:** `default`, `template`, `pick`

### 3. HTTP Request Step
Call external APIs.
```json
{
  "type": "http_request",
  "method": "POST",
  "url": "https://api.example.com/webhook",
  "headers": { "Authorization": "Bearer {{token}}" },
  "body": {
    "mode": "ctx"
  },
  "timeoutMs": 5000,
  "retries": 3
}
```

**Body Modes:** `ctx` (entire context), `custom` (custom JSON)

## 🗄️ Database Schema

### Workflows Table
- `id` (VARCHAR) - Primary key
- `name` (VARCHAR) - Workflow name
- `enabled` (BOOLEAN) - Active status
- `trigger` (JSON) - Trigger configuration
- `steps` (JSON) - Workflow steps
- `createdAt` (DATETIME) - Creation timestamp
- `updatedAt` (DATETIME) - Update timestamp

### Workflow Runs Table
- `id` (UUID) - Primary key
- `workflowId` (VARCHAR) - Foreign key
- `status` (ENUM) - success, failed, skipped
- `error` (TEXT) - Error message if failed
- `context` (JSON) - Execution context
- `startedAt` (DATETIME) - Start time
- `completedAt` (DATETIME) - Completion time

## 🔍 Testing with cURL

### Create Workflow
```bash
curl -X POST http://localhost:3001/api/v1/workflows \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Workflow",
    "enabled": true,
    "steps": [
      {
        "type": "transform",
        "ops": [
          { "op": "template", "to": "message", "template": "Hello {{name}}" }
        ]
      }
    ]
  }'
```

### Trigger Workflow
```bash
curl -X POST http://localhost:3001/api/v1/trigger/YOUR_TRIGGER_PATH \
  -H "Content-Type: application/json" \
  -d '{"name": "World"}'
```

## 📝 Scripts

- `npm run dev` - Start development server with auto-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production server

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** MySQL
- **ORM:** Sequelize
- **HTTP Client:** Axios

## 📁 Project Structure