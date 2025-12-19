import React, { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

interface Todo {
    id: number;
    username: string;
    task: string;
    done: boolean;
    updated: string;
}

interface TodoListProps {
    username: string;
    onLogout: () => void;
}

function TodoList({ username, onLogout }: TodoListProps) {
    const [todos, setTodos] = useState([]);
    const [newTask, setNewTask] = useState<string>('');
    const [openDropdown, setOpenDropdown] = useState<number | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editText, setEditText] = useState<string>('');

    useEffect(() => {
        fetchTodos();
    }, [username]); // Refetch when username changes (e.g., after login)

    // 1. READ: Fetch all todos for the current user
    const fetchTodos = async () => {
        try {
            const response = await fetch(`${API_URL}/todos/${username}`);

            if (!response.ok) {
                console.error('Failed to fetch todos:', response.statusText);
                return;
            }

            const data = await response.json();
            setTodos(data);
        } catch (err) {
            console.error('Error fetching todos:', err);
        }
    };

    // 2. CREATE: Add a new todo
    const handleAddTodo = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!newTask.trim()) return;

        try {
            const response = await fetch(`${API_URL}/todos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, task: newTask }),
            });

            if (!response.ok) {
                console.error('Failed to add todo:', response.statusText);
                return;
            }

            const newTodo = await response.json();
            // Add the new item to the beginning of the list
            setTodos([newTodo, ...todos]);
            setNewTask('');
        } catch (err) {
            console.error('Error adding todo:', err);
        }
    };

    // 3. UPDATE: Toggle the 'done' status
    const handleToggleDone = async (id: number, currentDoneStatus: boolean): Promise<void> => {
        const newDoneStatus = !currentDoneStatus;
        try {
            const response = await fetch(`${API_URL}/todos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ done: newDoneStatus }),
            });

            if (!response.ok) {
                console.error('Failed to update todo:', response.statusText);
                return;
            }

            // Update the status in the local state immediately
            setTodos(todos.map(todo =>
                todo.id === id ? { ...todo, done: newDoneStatus } : todo
            ));
        } catch (err) {
            console.error('Error toggling done status:', err);
        }
    };

    // UPDATE: Edit task text
    const handleEditTodo = async (id: number): Promise<void> => {
        if (!editText.trim()) return;
        try {
            const response = await fetch(`${API_URL}/todos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ task: editText }),
            });

            if (!response.ok) {
                console.error('Failed to update todo:', response.statusText);
                return;
            }

            setTodos(todos.map(todo =>
                todo.id === id ? { ...todo, task: editText } : todo
            ));
            setEditingId(null);
            setEditText('');
        } catch (err) {
            console.error('Error updating todo:', err);
        }
    };

    const startEditing = (todo: Todo): void => {
        setEditingId(todo.id);
        setEditText(todo.task);
        setOpenDropdown(null);
    };

    const cancelEditing = (): void => {
        setEditingId(null);
        setEditText('');
    };

    // 4. DELETE: Remove a todo item
    const handleDeleteTodo = async (id: number): Promise<void> => {
        try {
            const response = await fetch(`${API_URL}/todos/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                 console.error('Failed to delete todo:', response.statusText);
                return;
            }

            // Filter out the deleted item from the state
            setTodos(todos.filter(todo => todo.id !== id));
        } catch (err) {
            console.error('Error deleting todo:', err);
        }
    };

    const handleLogout = (): void => {
        // Clear storage and trigger state change in App.js
        localStorage.removeItem('todo_username');
        onLogout();
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-500 p-4 sm:p-6 md:p-8 ">
            <div className="max-w-2xl mx-auto mb-6 bg-white/10 backdrop-blur-sm rounded-xl p-4 flex items-center justify-center gap-4">
                <div className="bg-white rounded-full p-2">
                    <img src="/cei-logo.png" alt="CEI Logo" className="h-8 sm:h-10 w-auto" />
                </div>
                <p className="text-white text-sm sm:text-base font-medium">Full Stack Todo-List made by <span className='font-bold'>NukerDucker</span>.</p>
            </div>
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-2xl p-4 sm:p-6 md:p-8">
                <div className="flex justify-between items-center gap-4 mb-6">
                    <h1 className="text-2xl sm:text-4xl text-black">Hello, <span className="font-bold">{username}!</span></h1>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-400 transition-all duration-300"
                    >
                        Logout
                    </button>
                </div>

                <hr className="my-6 border-t-2 border-gray-400" />
                <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                    <h2 className="text-2xl sm:text-2xl font-bold text-gray-800">My Todo List</h2>
                </div>

                <form onSubmit={handleAddTodo} className="flex gap-3 mb-6">
                    <input
                        type="text"
                        placeholder="New Task"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        className="flex-1 px-4 py-3 rounded-xl bg-gray-100 border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                    <button
                        type="submit"
                        className="px-3 sm:px-6 py-3 bg-sky-500 text-white font-semibold rounded-xl hover:bg-sky-400 transition-all duration-300 shadow-lg"
                    >
                        <svg className="w-6 h-6 sm:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="hidden sm:inline">Add Task</span>
                    </button>
                </form>

                <ul className="space-y-3">
                    {todos.map(todo => (
                        <li
                            key={todo.id}
                            className={`flex items-center gap-3 p-4 rounded-xl border ${todo.done ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-300'}`}
                        >
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                <input
                                    type="checkbox"
                                    checked={!!todo.done}
                                    onChange={() => handleToggleDone(todo.id, todo.done)}
                                    className="w-5 h-5 rounded border-gray-300 text-sky-500 focus:ring-sky-500 cursor-pointer flex-shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                    {editingId === todo.id ? (
                                        <div className="flex flex-col sm:flex-row gap-2">
                                            <input
                                                type="text"
                                                value={editText}
                                                onChange={(e) => setEditText(e.target.value)}
                                                className="flex-1 px-3 py-2 rounded-lg bg-gray-100 border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                                                autoFocus
                                            />
                                            <div className="flex gap-1">
                                                <button
                                                    onClick={() => handleEditTodo(todo.id)}
                                                    className="px-3 py-2 bg-green-500 text-white text-sm font-semibold rounded-lg hover:bg-green-400 transition-all"
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    onClick={cancelEditing}
                                                    className="px-3 py-2 bg-gray-400 text-white text-sm font-semibold rounded-lg hover:bg-gray-300 transition-all"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <span className={`block text-gray-800 break-words ${todo.done ? 'line-through text-gray-200' : ''}`}>
                                                {todo.task}
                                            </span>
                                            <small className={`text-gray-400 text-xs sm:text-sm ${todo.done ? 'line-through text-gray-200' : ''}`}>
                                                Updated: {new Date(todo.updated).toLocaleString()}
                                            </small>
                                        </>
                                    )}
                                </div>
                            </div>

                            {editingId !== todo.id && (
                                <>
                                    {/* Desktop: Show Edit and Delete buttons */}
                                    <div className="hidden sm:flex gap-2 flex-shrink-0">
                                        <button
                                            onClick={() => startEditing(todo)}
                                            className="px-4 py-2 bg-sky-500 text-white text-sm font-semibold rounded-lg hover:bg-sky-400 transition-all duration-300"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteTodo(todo.id)}
                                            className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-lg hover:bg-red-400 transition-all duration-300"
                                        >
                                            Delete
                                        </button>
                                    </div>

                                    {/* Mobile: Show three-dot menu */}
                                    <div className="sm:hidden relative flex-shrink-0">
                                        <button
                                            onClick={() => setOpenDropdown(openDropdown === todo.id ? null : todo.id)}
                                            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
                                        >
                                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                            </svg>
                                        </button>

                                        {openDropdown === todo.id && (
                                            <div className="absolute right-0 mt-1 w-32 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                                <button
                                                    onClick={() => startEditing(todo)}
                                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-t-lg"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handleDeleteTodo(todo.id);
                                                        setOpenDropdown(null);
                                                    }}
                                                    className="w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-gray-100 rounded-b-lg"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>

                {todos.length === 0 && (
                    <p className="text-center text-gray-400 py-8">No tasks yet. Add one above!</p>
                )}
            </div>
        </div>
    );
}

export default TodoList;