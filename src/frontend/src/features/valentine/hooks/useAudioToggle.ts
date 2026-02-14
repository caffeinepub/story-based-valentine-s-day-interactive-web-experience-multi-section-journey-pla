import { useState, useEffect, useRef } from 'react';

export function useAudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Note: In a real implementation, you would add an audio file to public/assets/
    // For now, this is a placeholder that won't play anything
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      // Only play if user has interacted (browser autoplay policy)
      audioRef.current.play().catch(() => {
        // Silently fail if autoplay is blocked
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  };

  return { isPlaying, toggle };
}
