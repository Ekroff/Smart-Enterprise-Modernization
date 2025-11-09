import React from 'react';
import { TrafficSlider } from './TrafficSlider';

interface Route {
  id: number;
  endpoint: string;
  legacyTarget: string;
  newTarget: string;
  trafficPercentage: number;
}

interface RouteCardProps {
  route: Route;
  onPercentageChange: (id: number, percentage: number) => void;
}

export const RouteCard: React.FC<RouteCardProps> = ({ route, onPercentageChange }) => {
  const handlePercentageChange = (value: number) => {
    onPercentageChange(route.id, value);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-2xl shadow-md mb-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <div className="text-white">
          <h3 className="font-medium">{route.endpoint}</h3>
        </div>
        <div className="text-gray-300 text-sm">
          {route.legacyTarget}
        </div>
        <div className="text-gray-300 text-sm">
          {route.newTarget}
        </div>
        <div className="flex items-center">
          <TrafficSlider 
            value={route.trafficPercentage}
            onChange={handlePercentageChange}
          />
          <span className="ml-3 text-white w-10">{route.trafficPercentage}%</span>
        </div>
      </div>
    </div>
  );
};