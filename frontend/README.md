# Frontend Application

> React + TypeScript frontend with Tailwind CSS for the Todo List application.

## 🎨 Overview

A modern, responsive single-page application built with React 19 and TypeScript. Features a clean UI with mobile-first design principles.

## 📦 Dependencies

- **React 19** - UI framework
- **React DOM 19** - React rendering for web
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first CSS framework

## 🚀 Running the Frontend

### From root directory:
```bash
bun run frontend
```

### Standalone:
```bash
cd frontend
bun src/index.ts
```

### With watch mode:
```bash
bun --watch src/index.ts
```

The application will be available at `http://localhost:5002`.

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Login.tsx         # Login component
│   │   └── TodoList.tsx      # Main todo list component
│   ├── App.tsx               # Root application component
│   ├── frontend.tsx          # React entry point
│   ├── index.ts              # Bun server
│   ├── index.html            # HTML template
│   └── index.css             # Tailwind directives
├── public/
│   ├── output.css            # Compiled Tailwind CSS
│   └── cei-logo.png          # Logo asset
├── package.json
└── tsconfig.json
```

## 🎯 Components

### App.tsx

Root component that manages:
- User authentication state
- Routing between Login and TodoList
- LocalStorage for session persistence

**Props:** None

**State:**
- `currentUser: string | null` - Currently logged-in username

### Login.tsx

Authentication component for username-based login.

**Props:**
```typescript
interface LoginProps {
  onLogin: (username: string) => void;
}
```

**Features:**
- Username input validation
- Error message display
- API integration for login
- Responsive design

### TodoList.tsx

Main todo management component with full CRUD operations.

**Props:**
```typescript
interface TodoListProps {
  username: string;
  onLogout: () => void;
}
```

**Features:**
- Display all todos for current user
- Add new tasks
- Edit existing tasks
- Toggle task completion status
- Delete tasks
- Responsive mobile/desktop layouts
- Real-time updates

**State:**
```typescript
interface Todo {
  id: number;
  username: string;
  task: string;
  done: boolean;
  updated: string;
}
```

## 🎨 Styling

### Tailwind CSS

The application uses Tailwind CSS 4 with a custom configuration:

**Build CSS:**
```bash
npm run watch:css
# or
tailwindcss -i ./src/index.css -o ./public/output.css --watch
```

### Responsive Design

- Mobile-first approach
- Breakpoints:
  - `sm:` 640px and up
  - `md:` 768px and up
- Touch-friendly controls on mobile
- Dropdown menu for actions on small screens

### Color Scheme

- Primary: Sky blue (`sky-500`, `sky-400`)
- Background: Slate gradient (`slate-900` to `slate-500`)
- Text: Gray scale (`gray-800`, `gray-400`)
- Danger: Red (`red-500`, `red-400`)
- Success: Green (`green-500`, `green-400`)

## 🔌 API Integration

### Configuration

```typescript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';
```

### Fetch Operations

All API calls use native `fetch` API with async/await:

```typescript
// Example: Fetching todos
const response = await fetch(`${API_URL}/todos/${username}`);
const data = await response.json();
```

## 🧪 Development

### TypeScript

Strict TypeScript configuration for type safety:
- All props are typed with interfaces
- State variables have explicit types
- Event handlers use React event types

### Hot Reload

With `--watch` flag enabled in package.json, the server restarts automatically on file changes.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎯 Features

### User Experience
- ✅ Persistent login (localStorage)
- ✅ Inline task editing
- ✅ Instant UI updates
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design
- ✅ Accessible forms

### Technical
- ✅ TypeScript type safety
- ✅ Component-based architecture
- ✅ State management with React hooks
- ✅ RESTful API integration
- ✅ Modern ES6+ JavaScript

## 🔧 Build Configuration

### Bun Build

The server uses Bun's build API for TypeScript compilation:

```typescript
const result = await Bun.build({
  entrypoints: ["frontend/src/frontend.tsx"],
  target: "browser",
  define: {
    "process.env.REACT_APP_API_URL": JSON.stringify(process.env.REACT_APP_API_URL)
  }
});
```

---

Built with ❤️ using [Bun](https://bun.sh) and [React](https://react.dev)
