import React from 'react';

const StatusBadge = ({ status, type = 'stage' }) => {
  const getStatusColor = () => {
    const statusLower = status.toLowerCase();
    
    if (statusLower.includes('approved') || statusLower.includes('completed')) {
      return 'bg-green-100 text-green-800';
    }
    if (statusLower.includes('rejected')) {
      return 'bg-red-100 text-red-800';
    }
    if (statusLower.includes('progress')) {
      return 'bg-blue-100 text-blue-800';
    }
    if (statusLower.includes('revision')) {
      return 'bg-yellow-100 text-yellow-800';
    }
    if (statusLower.includes('locked')) {
      return 'bg-gray-100 text-gray-800';
    }
    if (statusLower.includes('unlocked')) {
      return 'bg-purple-100 text-purple-800';
    }
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
      {status}
    </span>
  );
};

export default StatusBadge;