import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import PhysioDashboard from './pages/PhysioDashboard';
import VerifyEmail from './pages/VerifyEmail';

const App = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const login = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <Navbar user={user} logout={logout} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login login={login} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify" element={<VerifyEmail />} />
        <Route 
          path="/dashboard" 
          element={
            user ? (
              user.role === 'PATIENT' ? <PatientDashboard user={user} /> : <PhysioDashboard user={user} />
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
      </Routes>
    </Router>
  );
};

const Navbar = ({ user, logout }) => (
  <nav className="navbar">
    <Link to="/" className="logo">PhysioConnect</Link>
    <div className="nav-links">
      {user ? (
        <>
          <Link to="/dashboard" className="btn-primary" style={{ marginRight: '1rem' }}>Dashboard</Link>
          <button onClick={logout} className="btn-primary" style={{ background: 'var(--bg-card)' }}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" className="btn-primary" style={{ marginRight: '1rem', background: 'transparent', border: '1px solid var(--primary)' }}>Sign In</Link>
          <Link to="/register" className="btn-primary">Sign Up</Link>
        </>
      )}
    </div>
  </nav>
);

export default App;
