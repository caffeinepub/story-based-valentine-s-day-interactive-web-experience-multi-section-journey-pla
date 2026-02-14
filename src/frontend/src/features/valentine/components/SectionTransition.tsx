import { ReactNode } from 'react';

interface SectionTransitionProps {
  children: ReactNode;
}

export function SectionTransition({ children }: SectionTransitionProps) {
  return (
    <div className="animate-fade-in">
      {children}
    </div>
  );
}
