import React from 'react';
import Dashboard from './components/Dashboard';
import Navigation from './components/Navigation';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import MigrationDetail from './components/MigrationDetail';
import RoutesPage from './components/RoutesPage';
import MigrationsPage from './components/MigrationsPage';
import { MinimalDashboard } from './components/MinimalDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/minimal" element={<MinimalDashboard />} />
            <Route path="/migration/:id" element={<MigrationDetail />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="/migrations" element={<MigrationsPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;