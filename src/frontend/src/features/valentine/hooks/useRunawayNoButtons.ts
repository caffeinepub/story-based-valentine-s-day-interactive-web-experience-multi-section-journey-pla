import { useState, useCallback } from 'react';

interface Position {
  x: number;
  y: number;
}

export function useRunawayNoButtons(count: number) {
  const [noButtonPositions, setNoButtonPositions] = useState<Position[]>(() =>
    Array.from({ length: count }, (_, i) => ({
      x: 20 + (i * 15) % 60,
      y: 20 + Math.floor(i / 4) * 30
    }))
  );

  const handleNoButtonInteraction = useCallback((index: number) => {
    setNoButtonPositions((prev) => {
      const newPositions = [...prev];
      // Generate new random position within safe bounds
      newPositions[index] = {
        x: Math.random() * 70 + 15, // 15% to 85%
        y: Math.random() * 60 + 20  // 20% to 80%
      };
      return newPositions;
    });
  }, []);

  return {
    noButtonPositions,
    handleNoButtonInteraction
  };
}
