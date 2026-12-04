import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'amber' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100';
  
  const variants = {
    primary: 'bg-[#d9381e] hover:bg-[#b92c14] active:bg-[#1E40AF] text-white shadow-sm hover:shadow focus:ring-[#d9381e] dark:bg-[#d9381e] dark:hover:bg-[#b92c14]',
    secondary: 'bg-[#fff4ec] hover:bg-[#fff4ec] text-[#2a1020] border border-[#efc9b3] dark:bg-[#20102f] dark:hover:bg-[#182234] dark:border-[#43275c] dark:text-[#fff1ea] focus:ring-slate-300',
    outline: 'border border-[#efc9b3] dark:border-[#43275c] bg-white dark:bg-[#20102f] text-[#2a1020] dark:text-[#fff1ea] hover:border-[#d9381e]/40 hover:bg-[#fff4ec]/40 dark:hover:border-[#ff9a7a]/40 dark:hover:bg-[#182234] focus:ring-[#d9381e]',
    amber: 'bg-[#D99A2B] hover:bg-[#B87F1E] text-white font-medium focus:ring-amber-500',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white focus:ring-rose-500',
    ghost: 'text-[#6a4558] hover:text-[#2a1020] dark:text-[#d0b4c4] dark:hover:text-[#fff1ea] hover:bg-[#fff4ec] dark:hover:bg-[#20102f]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-5 py-2.5 text-sm sm:text-base gap-2 font-medium',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
