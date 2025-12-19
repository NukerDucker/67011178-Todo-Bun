# Backend API

> Express.js REST API server for the Todo List application.

## 🔧 Overview

The backend provides a RESTful API for managing todo items and user authentication. Built with Express.js and MySQL.

## 📦 Dependencies

- **express** - Web framework
- **mysql2** - MySQL database driver
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

## 🚀 Running the Server

### From root directory:
```bash
bun run backend
```

### Standalone:
```bash
cd backend
bun server.ts
```

### With watch mode:
```bash
bun --watch server.ts
```

The server will start on `http://localhost:5001` (or the port specified in `API_PORT` environment variable).

## 🔌 API Endpoints

### Authentication

#### Login
```http
POST /api/login
Content-Type: application/json

{
  "username": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "username": "string"
  }
}
```

### Todo Operations

#### Get All Todos for User
```http
GET /api/todos/:username
```

**Response:**
```json
[
  {
    "id": 1,
    "username": "string",
    "task": "string",
    "done": false,
    "updated": "2025-12-19T10:30:00.000Z"
  }
]
```

#### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "username": "string",
  "task": "string"
}
```

**Response:**
```json
{
  "id": 1,
  "username": "string",
  "task": "string",
  "done": false,
  "updated": "2025-12-19T10:30:00.000Z"
}
```

#### Update Todo
```http
PUT /api/todos/:id
Content-Type: application/json

{
  "task": "string",  // optional
  "done": boolean    // optional
}
```

**Response:**
```json
{
  "message": "Todo updated successfully."
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
```

**Response:**
```json
{
  "message": "Todo deleted successfully."
}
```

## 🗄️ Database

### Connection Settings

Configure via environment variables or defaults:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ceidb
API_PORT=5001
```

### Database Schema

**Table: `todo`**
```sql
CREATE TABLE `todo` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(20) NOT NULL,
  `task` varchar(50) NOT NULL,
  `done` tinyint(1) NOT NULL DEFAULT '0',
  `updated` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);
```

## 🔒 Security Notes

⚠️ **Important:** This application uses a simplified authentication system for educational purposes only. It is **NOT secure** for production use.

For production, implement:
- Proper password hashing
- JWT tokens
- Session management
- Input validation & sanitization
- SQL injection prevention (use parameterized queries)
- Rate limiting

## 🛠️ Development

### Error Handling

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

### Logging

The server logs:
- Database connection status
- Server startup information
- Error messages to console

---

Built with [Bun](https://bun.sh) runtime
