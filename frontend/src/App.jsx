import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Home from './Home';
import Register from './Register';
import Landing from './Landing';

function readPersistedUser() {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem('user');
    return null;
  }
}

export default function App() {
  const [user, setUser] = useState(readPersistedUser);
  const isAuthenticated = Boolean(user);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public landing page */}
        <Route
          path="/"
          element={<Landing isAuthenticated={isAuthenticated} user={user} onLogout={handleLogout} />}
        />

        {/* Login: redirect straight to home if already logged in */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/home" replace /> : <Login onLogin={handleLogin} />}
        />

        {/* Register: redirect straight to home if already logged in */}
        <Route
          path="/register"
          element={isAuthenticated ? <Navigate to="/home" replace /> : <Register onLogin={handleLogin} />}
        />

        {/* Protected home/dashboard: redirect to login if NOT logged in */}
        <Route
          path="/home"
          element={isAuthenticated ? <Home onLogout={handleLogout} /> : <Navigate to="/login" replace />}
        />

        {/* Catch-all: redirect any random URL to the landing page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}