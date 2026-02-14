import { useState, useEffect } from 'react';
import { storyCopy } from '../content/storyCopy';
import { PrimaryActionButton } from './PrimaryActionButton';
import { CelebrationSurprises } from './CelebrationSurprises';

interface YesCelebrationViewProps {
  onContinue: () => void;
}

export function YesCelebrationView({ onContinue }: YesCelebrationViewProps) {
  const [showSurprises, setShowSurprises] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSurprises(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="rounded-[24px] bg-card shadow-lg border border-border/50 backdrop-blur-sm p-8 md:p-12 intense-glow animate-pop-in">
      <div className="text-center space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
          {storyCopy.celebration.mainMessage}
        </h2>
        <p className="text-2xl md:text-3xl text-foreground/80">
          {storyCopy.celebration.subtitle}
        </p>

        {/* Meme image */}
        <div className="my-8 flex justify-center">
          <img
            src="/assets/generated/valentine-meme.dim_900x600.png"
            alt="Cute romantic celebration"
            className="rounded-2xl shadow-soft-lg max-w-full h-auto animate-pop-in"
            style={{ animationDelay: '0.3s' }}
          />
        </div>

        <div className="space-y-4 text-lg md:text-xl text-foreground/80">
          {storyCopy.celebration.lines.map((line, i) => (
            <p key={i} className="animate-fade-in" style={{ animationDelay: `${0.5 + i * 0.2}s` }}>
              {line}
            </p>
          ))}
        </div>

        {showSurprises && <CelebrationSurprises />}

        <div className="mt-8 pt-8 border-t border-border/30">
          <PrimaryActionButton onClick={onContinue}>
            {storyCopy.celebration.button}
          </PrimaryActionButton>
        </div>
      </div>
    </div>
  );
}
