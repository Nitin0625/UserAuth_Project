import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Login({ onLogin, onSwitch }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const clientId = 'your-google-client-id.apps.googleusercontent.com'; // ✅ Replace this

  const handleGoogleLogin = () => {
    if (!window.google?.accounts?.id) {
      alert('Google script not loaded');
      return;
    }

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async ({ credential }) => {
        try {
          const res = await axios.post('http://localhost:5000/api/google-login', {
            tokenId: credential,
          });
          localStorage.setItem('token', res.data.token);
          onLogin(res.data.token);
        } catch (e) {
          console.error(e);
          alert('Google Login Failed');
        }
      },
    });

    window.google.accounts.id.prompt();
  };

  useEffect(() => {
    if (!window.google?.accounts?.id) {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    if (!/\S+@\S+\.\S+/.test(email)) return setErr('Email invalid');
    if (!password || password.length < 6) return setErr('Password too short');

    try {
      const res = await axios.post('http://localhost:5000/api/login', {
        email,
        password,
      });
      localStorage.setItem('token', res.data.token);
      onLogin(res.data.token);
    } catch (ex) {
      setErr(ex.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">Welcome Back</h2>

        <form onSubmit={submit} className="space-y-5">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 text-gray-800"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 text-gray-800"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {err && <p className="text-red-600 text-sm">{err}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-200"
          >
            Login
          </button>
        </form>

        
        <div className="mt-6">
          <button
            className="w-full flex justify-center items-center gap-3 border border-gray-300 py-3 rounded-xl transition duration-200 hover:shadow-md bg-white"
            onClick={handleGoogleLogin}
          >
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="Google logo"
              className="w-5 h-5"
            />
            <span className="text-gray-700 font-medium">Login with Google</span>
          </button>
        </div>

        <p className="mt-6 text-center text-gray-700">
          Don’t have an account?
          <button
            onClick={onSwitch}
            className="text-blue-600 hover:underline ml-1 font-medium"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
}
