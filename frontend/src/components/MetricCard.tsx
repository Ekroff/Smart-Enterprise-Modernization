import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  status: 'ok' | 'fail';
}

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, status }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-2xl shadow-md">
      <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
      <div className="flex items-baseline">
        <span className="text-white text-2xl font-bold">{value}</span>
        <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
          status === 'ok' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {status === 'ok' ? 'OK' : 'FAIL'}
        </span>
      </div>
    </div>
  );
};