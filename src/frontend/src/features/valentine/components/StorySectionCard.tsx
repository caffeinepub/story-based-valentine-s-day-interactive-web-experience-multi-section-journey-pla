import { ReactNode } from 'react';

interface StorySectionCardProps {
  children: ReactNode;
}

export function StorySectionCard({ children }: StorySectionCardProps) {
  return (
    <div className="rounded-[24px] bg-card shadow-lg border border-border/50 backdrop-blur-sm p-8 md:p-12 soft-glow animate-fade-in">
      {children}
    </div>
  );
}
