import React, { useState } from 'react';
import axios from 'axios';

export default function Register({ onSwitch }) {
  const [form, setForm] = useState({
    name: '', email: '', password: '', cpassword: ''
  });
  const [err, setErr] = useState('');

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Email invalid';
    if (form.password !== form.cpassword) return "Passwords don't match";
    if (form.password.length < 6) return "Password too short";
    return null;
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    const error = validate();
    if (error) return setErr(error);

    try {
      await axios.post('http://localhost:5000/api/register', form);
      alert('Registered successfully. Please log in.');
      onSwitch(); 
    } catch (ex) {
      setErr(ex.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">Create Account</h2>

        <form onSubmit={submit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={change}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 text-gray-800"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            autoComplete="email"
            value={form.email}
            onChange={change}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 text-gray-800"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            autoComplete="new-password"
            value={form.password}
            onChange={change}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 text-gray-800"
            required
          />
          <input
            type="password"
            name="cpassword"
            placeholder="Confirm Password"
            autoComplete="new-password"
            value={form.cpassword}
            onChange={change}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 text-gray-800"
            required
          />

          {err && <p className="text-red-600 text-sm">{err}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-200"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-gray-700">
          Already have an account?{' '}
          <button
            onClick={onSwitch}
            className="text-blue-600 hover:underline ml-1 font-medium"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
