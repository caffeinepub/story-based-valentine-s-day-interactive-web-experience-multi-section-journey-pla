import { storyCopy } from '../content/storyCopy';
import { PrimaryActionButton } from './PrimaryActionButton';
import { Heart } from 'lucide-react';

interface FinalClosingViewProps {
  onRestart: () => void;
}

export function FinalClosingView({ onRestart }: FinalClosingViewProps) {
  return (
    <div className="rounded-[24px] bg-card shadow-lg border border-border/50 backdrop-blur-sm p-8 md:p-12 soft-glow animate-fade-in text-center">
      <div className="flex justify-center mb-6">
        <Heart className="w-16 h-16 text-primary fill-primary animate-float" />
      </div>

      <div className="space-y-6 text-xl md:text-2xl text-foreground/90 leading-relaxed">
        {storyCopy.closing.lines.map((line, i) => (
          <p key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.3}s` }}>
            {line}
          </p>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-border/30">
        <PrimaryActionButton onClick={onRestart} variant="secondary">
          {storyCopy.closing.button}
        </PrimaryActionButton>
      </div>
    </div>
  );
}
