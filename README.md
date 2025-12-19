# Full Stack Todo List Application

> A modern, responsive todo list application built with React, TypeScript, and Node.js.

## 📋 Overview

This is a full-stack todo list application that allows users to manage their tasks with a simple username-based authentication system. Built by **NukerDucker** for CEI2025.

## 🛠️ Tech Stack

**Frontend:**
- React 19 with TypeScript
- Tailwind CSS for styling
- Bun runtime

**Backend:**
- Express.js
- MySQL database
- CORS enabled

**Build Tools:**
- Bun (JavaScript runtime)
- Tailwind CLI
- Concurrently for running multiple processes

## 📁 Project Structure

```
Todo/
├── backend/          # Express API server
├── frontend/         # React frontend application
├── db-setup/         # Database SQL setup file
├── docker-compose.yml
└── package.json      # Root workspace configuration
```

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed (v1.3.3 or higher)
- MySQL server running
- Node.js (for compatibility)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Todo
```

2. Install dependencies:
```bash
bun install
```

3. Set up the database:
```bash
# Import the SQL file into your MySQL database
mysql -u root -p < db-setup/todo.sql
```

4. Configure environment variables (optional):
```bash
# Create .env file in root
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ceidb
API_PORT=5001
PORT=5002
```

### Running the Application

**Development mode (recommended):**
```bash
bun run dev
```
This starts:
- Frontend server on `http://localhost:5002`
- Backend API on `http://localhost:5001`
- Tailwind CSS watcher for styling

**Run services individually:**
```bash
# Frontend only
bun run frontend

# Backend only
bun run backend

# Tailwind CSS watcher only
bun run watch:css
```

## 🎯 Features

- ✅ User authentication (username-based)
- ✅ Create, read, update, and delete todos
- ✅ Mark tasks as complete/incomplete
- ✅ Edit task descriptions
- ✅ Responsive design (mobile & desktop)
- ✅ Real-time task updates
- ✅ Persistent storage with MySQL

## 📱 Usage

1. Open `http://localhost:5002` in your browser
2. Enter a username to login
3. Add tasks using the input field
4. Check/uncheck tasks to mark them as done
5. Edit or delete tasks using the action buttons
6. Logout when finished

## 🔧 Configuration

### Database Configuration

Default MySQL connection settings:
- Host: `localhost`
- User: `root`
- Password: `` (empty)
- Database: `ceidb`
- Port: `3306` (default)

### API Endpoints

- `POST /api/login` - User login
- `GET /api/todos/:username` - Get all todos for user
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

## 📝 License

This project was created for educational purposes.

## 👤 Author

**NukerDucker**

---

Built with ❤️ using [Bun](https://bun.sh)
