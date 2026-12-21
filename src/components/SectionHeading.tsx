import React from 'react';

interface SectionHeadingProps {
  kicker?: string;
  index?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  lightBackground?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  index,
  title,
  subtitle,
  centered = false,
  lightBackground = false
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-4xl'}`}>
      <div className={`flex items-center gap-3 mb-3 ${centered ? 'justify-center' : ''}`}>
        {index && (
          <span className="font-mono-telemetry text-xs md:text-sm font-semibold tracking-widest text-phoenix-orange">
            {index}
          </span>
        )}
        {index && kicker && (
          <span className="text-phoenix-slate text-xs">-</span>
        )}
        {kicker && (
          <span className={`font-mono-telemetry text-xs uppercase tracking-widest font-semibold ${
            lightBackground ? 'text-phoenix-graphite' : 'text-phoenix-mutedGrey'
          }`}>
            {kicker}
          </span>
        )}
      </div>

      <h2 className={`text-3xl md:text-5xl font-extrabold tracking-tight leading-tight uppercase ${
        lightBackground ? 'text-phoenix-charcoal' : 'text-phoenix-warmWhite'
      }`}>
        {title}
      </h2>

      {subtitle && (
        <p className={`mt-4 text-base md:text-lg leading-relaxed ${
          lightBackground ? 'text-phoenix-slate' : 'text-phoenix-mutedGrey'
        }`}>
          {subtitle}
        </p>
      )}
      
      {/* Precision accent rule */}
      <div className={`mt-6 h-0.5 w-16 bg-phoenix-orange ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
};
