import React, { useState } from 'react';
import Login from './Components/Login';
import Dashboard from './Components/DashBoard';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (name) => setUser(name);
  const handleLogout = () => setUser(null);

  return (
    <main className="min-h-screen bg-slate-950">
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </main>
  );
}

export default App;