import React from 'react';

export interface ProgressBarProps {
  value: number; // 0 - 100
  max?: number;
  label?: string;
  sublabel?: string;
  colorHex?: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  showPercentage?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  sublabel,
  colorHex,
  variant = 'primary',
  size = 'md',
  showPercentage = true,
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  const variantColors = {
    primary: 'bg-indigo-600',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    info: 'bg-sky-500',
  };

  const heightStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className="w-full flex flex-col gap-1">
      {(label || showPercentage || sublabel) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>}
          {sublabel && <span className="text-slate-500 dark:text-slate-400">{sublabel}</span>}
          {showPercentage && <span className="font-semibold text-slate-900 dark:text-white">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden ${heightStyles[size]}`}>
        <div
          className={`h-full transition-all duration-500 rounded-full ${colorHex ? '' : variantColors[variant]}`}
          style={{ width: `${pct}%`, backgroundColor: colorHex }}
        />
      </div>
    </div>
  );
};
