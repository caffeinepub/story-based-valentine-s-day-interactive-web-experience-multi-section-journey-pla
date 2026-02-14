import { useState, useEffect } from 'react';
import { storyCopy } from '../content/storyCopy';

export function CelebrationSurprises() {
  const [visibleSurprises, setVisibleSurprises] = useState<number>(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setVisibleSurprises(1), 500),
      setTimeout(() => setVisibleSurprises(2), 1500),
      setTimeout(() => setVisibleSurprises(3), 2500)
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="space-y-4 mt-8">
      {visibleSurprises >= 1 && (
        <div className="rounded-[24px] bg-accent/30 border border-accent p-6 animate-pop-in">
          <p className="text-lg text-center text-accent-foreground">
            {storyCopy.celebration.surprises.compliment}
          </p>
        </div>
      )}

      {visibleSurprises >= 2 && (
        <div className="rounded-[24px] bg-secondary/50 border border-secondary p-6 animate-pop-in">
          <p className="text-lg text-center text-secondary-foreground">
            {storyCopy.celebration.surprises.joke}
          </p>
        </div>
      )}

      {visibleSurprises >= 3 && (
        <div className="rounded-[24px] bg-primary/20 border border-primary p-6 animate-pop-in">
          <p className="text-lg text-center text-foreground">
            {storyCopy.celebration.surprises.memory}
          </p>
        </div>
      )}
    </div>
  );
}
