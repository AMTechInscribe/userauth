import React from 'react';
import { Link } from 'react-router-dom';

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full p-8 bg-white rounded-lg shadow">
        <h1 className="text-2xl font-bold text-center mb-6">User Auth Demo</h1>
        <div className="flex gap-4 justify-center">
          <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded">Register</Link>
          <Link to="/login" className="px-4 py-2 bg-green-600 text-white rounded">Login</Link>
        </div>
      </div>
    </div>
  );
}
