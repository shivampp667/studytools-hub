import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'teal' | 'green' | 'amber' | 'coral' | 'slate';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'slate', className = '' }) => {
  const variants = {
    blue: 'bg-[#eff6ff] text-[#1d4ed8] border-[#dbeafe] dark:bg-[#101e35] dark:text-[#60a5fa] dark:border-[#263b58]',
    teal: 'bg-[#eff6ff] text-[#1d4ed8] border-[#dbeafe] dark:bg-[#101e35] dark:text-[#60a5fa] dark:border-[#263b58]',
    slate: 'bg-[#F6F9FC] text-[#64748B] border-[#E2E8F0] dark:bg-[#101e35] dark:text-[#94A3B8] dark:border-[#263b58]',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-[#101e35] dark:text-emerald-400 dark:border-[#263b58]',
    amber: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-[#101e35] dark:text-amber-400 dark:border-[#263b58]',
    coral: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-[#101e35] dark:text-rose-400 dark:border-[#263b58]',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
