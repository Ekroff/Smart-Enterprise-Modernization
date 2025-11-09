import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import axios from 'axios';

// Mock data for charts
const migrationData = [
  { name: 'Users', legacy: 4000, modern: 2400 },
  { name: 'Orders', legacy: 3000, modern: 1398 },
  { name: 'Products', legacy: 2000, modern: 9800 },
  { name: 'Payments', legacy: 2780, modern: 3908 },
  { name: 'Inventory', legacy: 1890, modern: 4800 },
];

const statusData = [
  { name: 'Active', value: 400 },
  { name: 'In Progress', value: 300 },
  { name: 'Pending', value: 300 },
  { name: 'Completed', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Dashboard = () => {
  const [routes, setRoutes] = useState([]);
  const [migrations, setMigrations] = useState([]);
  const [killSwitch, setKillSwitch] = useState(false);

  useEffect(() => {
    // Fetch routes data
    axios.get('/api/routes')
      .then(response => setRoutes(response.data))
      .catch(error => console.error('Error fetching routes:', error));

    // Fetch migrations data
    axios.get('/api/migrations')
      .then(response => setMigrations(response.data))
      .catch(error => console.error('Error fetching migrations:', error));
  }, []);

  const handleKillSwitch = () => {
    setKillSwitch(!killSwitch);
    // In a real implementation, this would send a request to the backend
    // to redirect all traffic to the legacy system
    alert(killSwitch ? 'Kill switch deactivated' : 'Kill switch activated! All traffic redirected to legacy system.');
  };

  const updateRoutePercentage = (id: number, percentage: number) => {
    // In a real implementation, this would send a request to update the route
    console.log(`Updating route ${id} to ${percentage}%`);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Migration Dashboard</h1>
        <button
          onClick={handleKillSwitch}
          className={`px-6 py-3 rounded-lg font-semibold text-white ${
            killSwitch ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
          } transition-colors duration-200`}
        >
          {killSwitch ? 'Deactivate Kill Switch' : 'Activate Kill Switch'}
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-500 mb-2">Total Routes</h3>
          <p className="text-3xl font-bold text-indigo-600">{routes.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-500 mb-2">Active Migrations</h3>
          <p className="text-3xl font-bold text-indigo-600">
            {migrations.filter((m: any) => m.status === 'in-progress').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-500 mb-2">Completed</h3>
          <p className="text-3xl font-bold text-indigo-600">
            {migrations.filter((m: any) => m.status === 'completed').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-500 mb-2">Pending</h3>
          <p className="text-3xl font-bold text-indigo-600">
            {migrations.filter((m: any) => m.status === 'pending').length}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Migration Progress</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={migrationData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="legacy" fill="#8884d8" name="Legacy System" />
                <Bar dataKey="modern" fill="#82ca9d" name="Modern System" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Migration Status</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Route Controls */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Route Controls</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Route
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Legacy Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  New Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Migration %
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {routes.map((route: any) => (
                <tr key={route.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {route.path}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {route.legacyService}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {route.newService}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={route.percentage}
                        onChange={(e) => updateRoutePercentage(route.id, parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="ml-4 text-sm font-medium text-gray-700 w-12">
                        {route.percentage}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">
                      Edit
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;