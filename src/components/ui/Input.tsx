import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[#2a1020] dark:text-[#fff1ea]">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 text-[#6a4558] dark:text-[#d0b4c4] pointer-events-none">
            {leftIcon}
          </div>
        )}
        <input
          id={inputId}
          className={`w-full rounded-lg border bg-white dark:bg-[#20102f] px-3.5 py-2.5 text-sm text-[#2a1020] dark:text-[#fff1ea] placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#d9381e]/20 ${
            leftIcon ? 'pl-10' : ''
          } ${rightIcon ? 'pr-10' : ''} ${
            error
              ? 'border-rose-500 focus:ring-rose-500 focus:border-rose-500'
              : 'border-[#efc9b3] dark:border-[#43275c] focus:border-[#d9381e] dark:focus:border-[#ff9a7a]'
          } ${className}`}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3.5 text-[#6a4558] dark:text-[#d0b4c4]">
            {rightIcon}
          </div>
        )}
      </div>
      {error ? (
        <span className="text-xs text-rose-500 font-medium">{error}</span>
      ) : helperText ? (
        <span className="text-xs text-[#6a4558] dark:text-[#d0b4c4]">{helperText}</span>
      ) : null}
    </div>
  );
};
