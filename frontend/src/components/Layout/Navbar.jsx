import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🌱</span>
            <span className="text-xl font-bold text-green-600">Carbon Tracker</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/dashboard"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/dashboard')
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-700 hover:text-green-600'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/log-activity"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/log-activity')
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-700 hover:text-green-600'
              }`}
            >
              Log Activity
            </Link>
            <Link
              to="/leaderboard"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/leaderboard')
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-700 hover:text-green-600'
              }`}
            >
              Leaderboard
            </Link>
            <Link
              to="/goals"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/goals')
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-700 hover:text-green-600'
              }`}
            >
              Goals
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
