import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold flex items-center">
              <span className="bg-white text-indigo-700 rounded-lg px-2 py-1 mr-2">SEM</span>
              Smart Enterprise Modernization
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium bg-indigo-800">
                Dashboard
              </Link>
              <Link to="/migrations" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600">
                Migrations
              </Link>
              <Link to="/routes" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600">
                Routes
              </Link>
              <Link to="/settings" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600">
                Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;