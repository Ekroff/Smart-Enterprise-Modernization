import React, { useState } from 'react';
import { RouteCard } from './RouteCard';
import { MetricCard } from './MetricCard';
import { KillSwitch } from './KillSwitch';

// Mock data for routes
interface Route {
  id: number;
  endpoint: string;
  legacyTarget: string;
  newTarget: string;
  trafficPercentage: number;
}

const initialRoutes: Route[] = [
  { id: 1, endpoint: '/api/users', legacyTarget: 'user-service-v1', newTarget: 'user-service-v2', trafficPercentage: 30 },
  { id: 2, endpoint: '/api/orders', legacyTarget: 'order-service-v1', newTarget: 'order-service-v2', trafficPercentage: 75 },
  { id: 3, endpoint: '/api/products', legacyTarget: 'product-service-v1', newTarget: 'product-service-v2', trafficPercentage: 50 },
];

// Mock metrics data
const metrics = [
  { title: 'Error %', value: '2.4%', status: 'ok' as const },
  { title: 'Latency (ms)', value: '142', status: 'ok' as const },
  { title: 'Status', value: 'Operational', status: 'ok' as const },
];

export const MinimalDashboard = () => {
  const [routes, setRoutes] = useState<Route[]>(initialRoutes);
  const [killSwitchActive, setKillSwitchActive] = useState(false);

  const handlePercentageChange = (id: number, percentage: number) => {
    setRoutes(routes.map(route => 
      route.id === id ? { ...route, trafficPercentage: percentage } : route
    ));
  };

  const handleKillSwitchToggle = () => {
    setKillSwitchActive(!killSwitchActive);
    // In a real implementation, this would send a request to the backend
    // to redirect all traffic to the legacy system
    alert(killSwitchActive ? 'Kill switch deactivated' : 'Kill switch activated! All traffic redirected to legacy system.');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 font-sans" style={{ fontFamily: 'Roboto, sans-serif' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Smart Enterprise Modernization Platform</h1>
          <KillSwitch isActive={killSwitchActive} onToggle={handleKillSwitchToggle} />
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {metrics.map((metric, index) => (
            <MetricCard 
              key={index}
              title={metric.title}
              value={metric.value}
              status={metric.status}
            />
          ))}
        </div>

        {/* Migration Control Panel */}
        <div className="bg-gray-800 p-4 rounded-2xl shadow-md mb-8">
          <h2 className="text-xl font-bold mb-4">Migration Control Panel</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              Apply Changes
            </button>
            <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors">
              Shadow Mode
            </button>
            <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors">
              Reset All
            </button>
          </div>
        </div>

        {/* Active Routes */}
        <div className="bg-gray-800 p-4 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold mb-4">Active Routes</h2>
          <div className="grid grid-cols-1 gap-2">
            {routes.map(route => (
              <RouteCard 
                key={route.id}
                route={route}
                onPercentageChange={handlePercentageChange}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};