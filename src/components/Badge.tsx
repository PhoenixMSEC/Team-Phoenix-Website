import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'orange' | 'amber' | 'slate' | 'emerald' | 'blue' | 'purple' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'orange',
  size = 'sm',
  className = ''
}) => {
  const variantStyles = {
    orange: 'bg-phoenix-orange/15 text-phoenix-orange border-phoenix-orange/30',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    slate: 'bg-phoenix-graphite text-phoenix-mutedGrey border-phoenix-border',
    emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    blue: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    purple: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    outline: 'bg-transparent text-phoenix-warmWhite border-phoenix-borderLight'
  };

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-0.5 tracking-wider',
    md: 'text-sm px-3 py-1 tracking-wider'
  };

  return (
    <span
      className={`inline-flex items-center font-mono-telemetry uppercase font-medium border rounded-sm transition-colors duration-200 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
};
