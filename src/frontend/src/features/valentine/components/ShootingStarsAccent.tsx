import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Star {
  id: number;
  left: number;
  top: number;
  delay: number;
}

export function ShootingStarsAccent() {
  const [stars, setStars] = useState<Star[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const createStar = () => {
      const newStar: Star = {
        id: Date.now(),
        left: Math.random() * 100,
        top: Math.random() * 50,
        delay: 0
      };
      setStars((prev) => [...prev, newStar]);

      setTimeout(() => {
        setStars((prev) => prev.filter((s) => s.id !== newStar.id));
      }, 2000);
    };

    const interval = setInterval(createStar, 8000);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute w-1 h-1 bg-primary rounded-full animate-shooting-star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            boxShadow: '0 0 4px 2px oklch(0.75 0.15 350 / 0.8)'
          }}
        />
      ))}
    </div>
  );
}
