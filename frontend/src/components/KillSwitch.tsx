import React from 'react';

interface KillSwitchProps {
  isActive: boolean;
  onToggle: () => void;
}

export const KillSwitch: React.FC<KillSwitchProps> = ({ isActive, onToggle }) => {
  const handleClick = () => {
    onToggle();
  };

  return (
    <div className="absolute top-4 right-4 flex items-center">
      <button
        onClick={handleClick}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          isActive ? 'bg-red-500' : 'bg-gray-600'
        }`}
        aria-pressed={isActive}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            isActive ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
      <span className="ml-2 text-white text-sm font-medium">
        {isActive ? 'Kill Switch ON' : 'Kill Switch OFF'}
      </span>
    </div>
  );
};