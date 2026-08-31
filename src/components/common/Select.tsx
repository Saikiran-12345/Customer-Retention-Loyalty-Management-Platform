import React from 'react';

export interface SelectOption {
  label: string;
  value: string | number;
  description?: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'value'> {
  label?: string;
  error?: string;
  options: SelectOption[];
  helperText?: string;
  value?: string | number;
}

export const Select: React.FC<SelectProps> = ({
  label,
  error,
  options,
  helperText,
  className = '',
  id,
  value,
  ...props
}) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <select
        id={selectId}
        value={value}
        className={`w-full rounded-lg border text-sm px-3 py-2 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-800 disabled:opacity-50 ${
          error
            ? 'border-rose-500 text-rose-900 focus:ring-rose-500'
            : 'border-slate-300 text-slate-900 dark:border-slate-700 dark:text-white'
        } ${className}`}
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? (
        <span className="text-xs text-rose-600 dark:text-rose-400">{error}</span>
      ) : helperText ? (
        <span className="text-xs text-slate-500 dark:text-slate-400">{helperText}</span>
      ) : null}
    </div>
  );
};
