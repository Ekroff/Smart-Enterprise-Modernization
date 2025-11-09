import React from 'react';

interface TrafficSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export const TrafficSlider: React.FC<TrafficSliderProps> = ({ value, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseInt(e.target.value, 10));
  };

  return (
    <input
      type="range"
      min="0"
      max="100"
      value={value}
      onChange={handleChange}
      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
    />
  );
};