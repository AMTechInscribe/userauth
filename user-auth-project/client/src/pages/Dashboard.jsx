import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const nav = useNavigate();
  const stored = localStorage.getItem('authUser');
  let user = null;
  if (stored) {
    try { user = JSON.parse(stored); } catch {}
  }

  const logout = () => {
    localStorage.removeItem('authUser');
    nav('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-6 bg-white shadow rounded">
          <p className="mb-4">You are not logged in.</p>
          <button onClick={() => nav('/login')} className="px-3 py-2 bg-blue-600 text-white rounded">Go to Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-bold">Welcome, {user.name} 👋</h1>
        <p className="mt-2 text-gray-600">You are logged in as <strong>{user.email}</strong></p>

        <div className="mt-6">
          <button onClick={logout} className="px-4 py-2 bg-red-600 text-white rounded">Logout</button>
        </div>
      </div>
    </div>
  );
}
