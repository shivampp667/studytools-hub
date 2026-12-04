import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'teal' | 'green' | 'amber' | 'coral' | 'slate';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'slate', className = '' }) => {
  const variants = {
    blue: 'bg-[#fff4ec] text-[#b92c14] border-[#ffe6d6] dark:bg-[#20102f] dark:text-[#ff9a7a] dark:border-[#43275c]',
    teal: 'bg-[#fff4ec] text-[#b92c14] border-[#ffe6d6] dark:bg-[#20102f] dark:text-[#ff9a7a] dark:border-[#43275c]',
    slate: 'bg-[#fff4ec] text-[#6a4558] border-[#efc9b3] dark:bg-[#20102f] dark:text-[#d0b4c4] dark:border-[#43275c]',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-[#20102f] dark:text-emerald-400 dark:border-[#43275c]',
    amber: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-[#20102f] dark:text-amber-400 dark:border-[#43275c]',
    coral: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-[#20102f] dark:text-rose-400 dark:border-[#43275c]',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
