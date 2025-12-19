import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import TodoList from './components/TodoList';

export function App() {
    const [currentUser, setCurrentUser] = useState<string | null>(null);

    // Check for stored username on initial load
    useEffect(() => {
        const storedUser = localStorage.getItem('todo_username');
        if (storedUser) {
            setCurrentUser(storedUser);
        }
    }, []);

    const handleLogin = (username: string): void => {
        setCurrentUser(username);
    };

    const handleLogout = (): void => {
        // Clear username from local storage and state
        localStorage.removeItem('todo_username');
        setCurrentUser(null);
    };

    return (
        <div className="App w-full min-h-screen">
            {currentUser ? (
                <TodoList username={currentUser} onLogout={handleLogout} />
            ) : (
                <Login onLogin={handleLogin} />
            )}
        </div>
    );
}


export default App;
