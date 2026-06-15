import React from 'react';

interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-7xl mb-6">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
      {description && <p className="text-lg text-gray-500 text-center max-w-md">{description}</p>}
    </div>
  );
};

export default EmptyState;
