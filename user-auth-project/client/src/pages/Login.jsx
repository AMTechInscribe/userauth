import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (!form.email || !form.password) {
      setMsg({ type: 'error', text: 'Please enter email and password.' });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg({ type: 'error', text: data.error || 'Login failed.' });
      } else {
        // Save minimal user info (no JWT)
        localStorage.setItem('authUser', JSON.stringify(data.user));
        setMsg({ type: 'success', text: data.message || 'Login successful' });
        setTimeout(() => nav('/dashboard'), 600);
      }
    } catch (err) {
      setMsg({ type: 'error', text: 'Server error.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="w-full max-w-md p-8 bg-white rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Login</h2>

        {msg && (
          <div className={`p-2 mb-4 rounded ${msg.type==='error' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
            {msg.text}
          </div>
        )}

        <label className="block mb-2">
          <span className="text-sm">Email</span>
          <input name="email" value={form.email} onChange={onChange} type="email" className="mt-1 block w-full p-2 border rounded" />
        </label>

        <label className="block mb-4">
          <span className="text-sm">Password</span>
          <input name="password" value={form.password} onChange={onChange} type="password" className="mt-1 block w-full p-2 border rounded" />
        </label>

        <button disabled={loading} className="w-full py-2 bg-green-600 text-white rounded">
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="mt-4 text-sm text-center">
          Don't have an account? <Link to="/register" className="text-blue-600">Register</Link>
        </p>
      </form>
    </div>
  );
}
