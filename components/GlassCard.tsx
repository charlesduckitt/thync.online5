import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', title }) => {
  return (
    <div className={`glass-card-frame rounded-2xl p-2 ${className}`}>
      <div className="glass-card-content rounded-xl p-6 sm:p-8 h-full">
        {title && (
          <h2 className="font-comfortaa text-sm uppercase tracking-widest text-gray-700 mb-6 pb-2 border-b border-gray-200" style={{ fontSize: '14px' }}>
            {title}
          </h2>
        )}
        <div className="text-content text-gray-600 space-y-4">
            {children}
        </div>
      </div>
    </div>
  );
};

export default GlassCard;