import React from 'react';
import { Info } from 'lucide-react';

interface VerificationNoticeProps {
  title: string;
  children: React.ReactNode;
  variant?: 'info' | 'caution' | 'historical';
  className?: string;
}

export const VerificationNotice: React.FC<VerificationNoticeProps> = ({
  title,
  children,
  variant = 'info',
  className = ''
}) => {
  const styles = {
    info: 'border-phoenix-border bg-phoenix-graphite/40 text-phoenix-mutedGrey',
    caution: 'border-amber-500/30 bg-amber-500/5 text-amber-200/80',
    historical: 'border-phoenix-orange/30 bg-phoenix-orange/5 text-phoenix-warmWhite/90'
  };

  return (
    <div className={`p-4 md:p-5 rounded-sm border text-xs md:text-sm leading-relaxed ${styles[variant]} ${className}`}>
      <div className="flex items-center gap-2 mb-2 font-mono-telemetry font-semibold tracking-wider uppercase text-phoenix-warmWhite">
        <Info className="w-4 h-4 text-phoenix-orange shrink-0" />
        <span>{title}</span>
      </div>
      <div className="text-phoenix-mutedGrey text-xs leading-normal">
        {children}
      </div>
    </div>
  );
};
