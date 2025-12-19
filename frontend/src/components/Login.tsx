import React, { useState } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

interface LoginProps {
    onLogin: (username: string) => void;
}

function Login({ onLogin }: LoginProps) {
    const [username, setUsername] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        setError('');

        if (!username.trim()) {
            setError('Please enter a username.');
            return;
        }

        try {
            // Use Fetch API for POST request
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username }), // Convert object to JSON string
            });

            // Check if the response status is OK (200-299)
            if (!response.ok) {
                const errorData = await response.json();
                setError(errorData.message || 'Login failed due to server error.');
                return;
            }

            const data = await response.json(); // Parse the response body as JSON

            if (data.success) {
                localStorage.setItem('todo_username', username);
                onLogin(username); // Update App component state
            } else {
                setError(data.message || 'Login failed.');
            }
        } catch (err) {
            // Handle network connection errors
            setError('Network error: Could not connect to the server.');
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-900 to-slate-500">
            <div className="p-12 rounded-xl bg-white shadow-2xl w-96">
                <div className="flex justify-center mb-6">
                    <img src="/cei-logo.png" alt="CEI Logo" className="h-16 w-auto" />
                </div>
                <h1 className="text-3xl font-bold mb-6 text-gray-800">Login</h1>
                <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="px-4 py-3 w-full rounded-xl bg-gray-100 border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                    <button type="submit" className="px-8 py-3 w-full bg-sky-500 text-white font-semibold rounded-xl hover:bg-sky-400 transition-all duration-300 shadow-lg">
                        Login
                    </button>
                </form>
                {error && <p className="mt-4 text-red-500 font-medium">{error}</p>}
            </div>
        </div>
    );
}

export default Login;