
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import Goals from './components/Dashboard/Goals.jsx';
import ActivityForm from './components/Activities/ActivityForm.jsx';
import Leaderboard from './components/Leaderboard/Leaderboard.jsx';
import Navbar from './components/Layout/Navbar.jsx';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/login" element={<Navigate to="/dashboard" replace />} />
          <Route path="/register" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/log-activity" element={<ActivityForm />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
