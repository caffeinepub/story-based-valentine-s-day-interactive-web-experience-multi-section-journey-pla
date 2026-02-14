import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface FloatingHeartsBackgroundProps {
  intensity?: 'normal' | 'intense';
}

interface Heart {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  drift: number;
}

export function FloatingHeartsBackground({ intensity = 'normal' }: FloatingHeartsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const heartsRef = useRef<Heart[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize hearts
    const heartCount = prefersReducedMotion ? 10 : (intensity === 'intense' ? 40 : 20);
    heartsRef.current = Array.from({ length: heartCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 15 + 10,
      speed: Math.random() * 0.5 + 0.3,
      opacity: Math.random() * 0.3 + 0.2,
      drift: Math.random() * 0.5 - 0.25
    }));

    const drawHeart = (x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = 'oklch(0.75 0.15 350)';
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(x, y + topCurveHeight);
      // Left curve
      ctx.bezierCurveTo(
        x, y,
        x - size / 2, y,
        x - size / 2, y + topCurveHeight
      );
      ctx.bezierCurveTo(
        x - size / 2, y + (size + topCurveHeight) / 2,
        x, y + (size + topCurveHeight) / 1.5,
        x, y + size
      );
      // Right curve
      ctx.bezierCurveTo(
        x, y + (size + topCurveHeight) / 1.5,
        x + size / 2, y + (size + topCurveHeight) / 2,
        x + size / 2, y + topCurveHeight
      );
      ctx.bezierCurveTo(
        x + size / 2, y,
        x, y,
        x, y + topCurveHeight
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      heartsRef.current.forEach((heart) => {
        drawHeart(heart.x, heart.y, heart.size, heart.opacity);

        if (!prefersReducedMotion) {
          heart.y -= heart.speed;
          heart.x += heart.drift;

          if (heart.y + heart.size < 0) {
            heart.y = canvas.height + heart.size;
            heart.x = Math.random() * canvas.width;
          }

          if (heart.x < -heart.size) {
            heart.x = canvas.width + heart.size;
          } else if (heart.x > canvas.width + heart.size) {
            heart.x = -heart.size;
          }
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current !== undefined) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [intensity, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}
