import React, { useEffect, useState, useRef } from 'react';

interface MetricCounterProps {
  value: number;
  suffix?: string;
  label: string;
  description?: string;
  verified?: boolean;
}

export const MetricCounter: React.FC<MetricCounterProps> = ({
  value,
  suffix = '',
  label,
  description,
  verified = true
}) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 1200; // ms
          const stepTime = 25;
          const totalSteps = duration / stepTime;
          const increment = value / totalSteps;

          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={elementRef}
      className="p-6 md:p-8 bg-phoenix-graphite/40 border border-phoenix-border hover:border-phoenix-orange/40 transition-all duration-300 rounded-sm relative group"
    >
      <div className="absolute top-3 right-3">
        {verified ? (
          <span className="font-mono-telemetry text-[10px] uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-xs">
            VERIFIED
          </span>
        ) : (
          <span className="font-mono-telemetry text-[10px] uppercase text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded-xs">
            PROVISIONAL
          </span>
        )}
      </div>

      <div className="font-mono-telemetry text-4xl md:text-6xl font-black text-phoenix-warmWhite tracking-tight mb-2 flex items-baseline">
        <span className="text-phoenix-orange">{count}</span>
        <span className="text-phoenix-warmWhite/80">{suffix}</span>
      </div>

      <h3 className="font-mono-telemetry text-xs md:text-sm uppercase tracking-wider font-bold text-phoenix-warmWhite mt-1">
        {label}
      </h3>

      {description && (
        <p className="text-xs text-phoenix-mutedGrey mt-2 leading-relaxed">
          {description}
        </p>
      )}

      {/* Decorative technical corner marker */}
      <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-phoenix-orange/40 group-hover:border-phoenix-orange transition-colors" />
    </div>
  );
};
