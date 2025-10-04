import React from 'react';

interface StatusBadgeProps {
  status: string;
  phase: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, phase }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'new':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="flex flex-col space-y-1">
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
        {status}
      </span>
      <span className="text-xs text-gray-500">{phase}</span>
    </div>
  );
};

export default StatusBadge;