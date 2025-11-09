import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RoutesPage = () => {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newRoute, setNewRoute] = useState({
    path: '',
    legacyService: '',
    newService: '',
    percentage: 0
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = () => {
    axios.get('/api/routes')
      .then(response => {
        setRoutes(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching routes:', error);
        setLoading(false);
      });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewRoute({
      ...newRoute,
      [name]: name === 'percentage' ? parseInt(value) : value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('/api/routes', newRoute)
      .then(response => {
        setRoutes([...routes, response.data]);
        setNewRoute({
          path: '',
          legacyService: '',
          newService: '',
          percentage: 0
        });
        setShowForm(false);
      })
      .catch(error => {
        console.error('Error creating route:', error);
      });
  };

  const handleDelete = (id: number) => {
    axios.delete(`/api/routes/${id}`)
      .then(() => {
        setRoutes(routes.filter((route: any) => route.id !== id));
      })
      .catch(error => {
        console.error('Error deleting route:', error);
      });
  };

  const updateRoutePercentage = (id: number, percentage: number) => {
    const updatedRoutes = routes.map((route: any) => {
      if (route.id === id) {
        return { ...route, percentage };
      }
      return route;
    });
    setRoutes(updatedRoutes);
    
    // In a real implementation, we would also update the backend
    // axios.put(`/api/routes/${id}`, { ...routes.find(r => r.id === id), percentage });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Routing Rules</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
        >
          {showForm ? 'Cancel' : 'Add New Route'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Route</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="path" className="block text-sm font-medium text-gray-700 mb-1">
                  Path
                </label>
                <input
                  type="text"
                  id="path"
                  name="path"
                  value={newRoute.path}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="/api/users"
                  required
                />
              </div>
              <div>
                <label htmlFor="legacyService" className="block text-sm font-medium text-gray-700 mb-1">
                  Legacy Service
                </label>
                <input
                  type="text"
                  id="legacyService"
                  name="legacyService"
                  value={newRoute.legacyService}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="user-service-v1"
                  required
                />
              </div>
              <div>
                <label htmlFor="newService" className="block text-sm font-medium text-gray-700 mb-1">
                  New Service
                </label>
                <input
                  type="text"
                  id="newService"
                  name="newService"
                  value={newRoute.newService}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="user-service-v2"
                  required
                />
              </div>
              <div>
                <label htmlFor="percentage" className="block text-sm font-medium text-gray-700 mb-1">
                  Migration Percentage
                </label>
                <input
                  type="number"
                  id="percentage"
                  name="percentage"
                  min="0"
                  max="100"
                  value={newRoute.percentage}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
            </div>
            <div className="mt-6">
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              >
                Create Route
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Path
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
                    <button
                      onClick={() => handleDelete(route.id)}
                      className="text-red-600 hover:text-red-900"
                    >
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

export default RoutesPage;