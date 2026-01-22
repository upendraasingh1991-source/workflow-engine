# Workflow Engine - Frontend

Modern React application for managing and monitoring workflow automations.

## 🚀 Features

- ✅ Create, edit, and delete workflows
- ✅ Monaco code editor for JSON workflow configuration
- ✅ Real-time workflow status monitoring
- ✅ Copy trigger URLs to clipboard
- ✅ Enable/disable workflows with one click
- ✅ Beautiful gradient UI with smooth animations
- ✅ Full TypeScript support
- ✅ Responsive design

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Backend server running on http://localhost:3001

## 🔧 Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure API Endpoint

The frontend is pre-configured to connect to `http://localhost:3001/api/v1`

If your backend runs on a different URL, update `src/services/api.ts`:
```typescript
const API_BASE = 'http://your-backend-url/api/v1';
```

### 3. Run Development Server
```bash
npm run dev
```

Application will start on `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

Build output will be in `dist/` folder

### 5. Preview Production Build
```bash
npm run preview
```

## 📚 Usage Guide

### Creating a Workflow

1. Click "Create Workflow" button
2. Enter workflow name
3. Toggle "Enabled" checkbox if needed
4. Edit workflow steps in JSON editor
5. Click "Create Workflow"

### Example Workflow JSON
```json
[
  {
    "type": "filter",
    "conditions": [
      { "path": "type", "op": "eq", "value": "user.signup" }
    ]
  },
  {
    "type": "transform",
    "ops": [
      { "op": "default", "path": "welcome_message", "value": "Welcome!" },
      { "op": "template", "to": "email_subject", "template": "Welcome {{name}}" }
    ]
  },
  {
    "type": "http_request",
    "method": "POST",
    "url": "https://api.sendgrid.com/v3/mail/send",
    "headers": {
      "Authorization": "Bearer YOUR_API_KEY",
      "Content-Type": "application/json"
    },
    "body": {
      "mode": "custom",
      "value": {
        "personalizations": [
          {
            "to": [{ "email": "{{email}}" }],
            "subject": "{{email_subject}}"
          }
        ],
        "from": { "email": "noreply@example.com" },
        "content": [
          {
            "type": "text/plain",
            "value": "{{welcome_message}}"
          }
        ]
      }
    },
    "timeoutMs": 5000,
    "retries": 2
  }
]
```

### Editing a Workflow

1. Click "Edit" button on any workflow card
2. Modify name, status, or steps
3. Click "Save Changes"

### Triggering a Workflow

1. Copy the trigger URL from workflow card
2. Send POST request to the URL with your data
3. View execution status in response

Example:
```bash
curl -X POST http://localhost:3001/api/v1/trigger/YOUR_PATH \
  -H "Content-Type: application/json" \
  -d '{"type": "user.signup", "name": "John", "email": "john@example.com"}'
```

### Deleting a Workflow

1. Click "Delete" button on workflow card
2. Confirm deletion in dialog

## 🎨 Components

### WorkflowList
Displays all workflows in a card layout with:
- Workflow name and status badge
- Trigger URL with copy button
- Step count
- Edit and Delete actions

### WorkflowForm
Create new workflows with:
- Name input
- Enable/disable toggle
- Monaco JSON editor for steps
- Validation and error handling

### WorkflowEditor
Edit existing workflows with:
- All WorkflowForm features
- Display workflow ID and trigger URL
- Pre-populated with current values

## 🛠️ Tech Stack

- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Code Editor:** Monaco Editor
- **HTTP Client:** Axios
- **Styling:** Inline CSS (no CSS framework)

## 📁 Project Structure