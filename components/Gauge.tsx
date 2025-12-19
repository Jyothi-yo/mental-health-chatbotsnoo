
import React from 'react';

interface GaugeProps {
  percentage: number;
  label: string;
}

export const Gauge: React.FC<GaugeProps> = ({ percentage, label }) => {
  const radius = 80;
  const stroke = 14;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Determine color based on percentage
  const getColor = (p: number) => {
    if (p >= 80) return '#10b981'; // emerald-500
    if (p >= 60) return '#3b82f6'; // blue-500
    if (p >= 40) return '#f59e0b'; // amber-500
    if (p >= 20) return '#ef4444'; // red-500
    return '#7f1d1d'; // red-900
  };

  return (
    <div className="flex flex-col items-center justify-center relative w-full h-32">
      <svg
        height={radius}
        width={radius * 2}
        viewBox={`0 0 ${radius * 2} ${radius}`}
        className="absolute bottom-0"
      >
        {/* Background Track */}
        <path
          d={`M ${stroke} ${radius} A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${radius * 2 - stroke} ${radius}`}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        {/* Progress Track */}
        <path
          d={`M ${stroke} ${radius} A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${radius * 2 - stroke} ${radius}`}
          fill="none"
          stroke={getColor(percentage)}
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ 
            strokeDashoffset, 
            transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 1s ease' 
          }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute bottom-2 flex flex-col items-center">
        <span className="text-4xl font-bold text-slate-800 tracking-tight">{percentage}%</span>
        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{label}</span>
      </div>
    </div>
  );
};
