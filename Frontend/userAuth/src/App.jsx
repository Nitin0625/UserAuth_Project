import React, { useState } from 'react';
import Login from './login/Login';
import Register from './register/Register';
import Dashboard from './dashboard/Dashboard';
function App() {
  const [page, setPage] = useState('login');
  const [token, setToken] = useState('');
  

  if (!token) {
    if (page === 'login')
      return <Login onLogin={(tk) => setToken(tk)} onSwitch={() => setPage('register')} />;
    else
      return <Register onSwitch={() => setPage('login')} />;
  }
  return <Dashboard token={token} onLogout={() => { setToken(''); setPage('login'); }} />;
}
export default App;
