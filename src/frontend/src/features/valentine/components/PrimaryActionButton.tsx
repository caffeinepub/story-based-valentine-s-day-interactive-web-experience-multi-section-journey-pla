import { ReactNode } from 'react';

interface PrimaryActionButtonProps {
  onClick: () => void;
  children: ReactNode;
  variant?: 'default' | 'secondary';
}

export function PrimaryActionButton({ onClick, children, variant = 'default' }: PrimaryActionButtonProps) {
  const baseClasses = "px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 hover:scale-105 active:scale-95 shadow-soft";
  const variantClasses = variant === 'default' 
    ? "bg-primary text-primary-foreground hover:shadow-lg"
    : "bg-secondary text-secondary-foreground hover:shadow-lg";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses}`}
    >
      {children}
    </button>
  );
}
