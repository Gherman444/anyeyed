import { useMemo } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function Particles() {
  const prefersReduced = usePrefersReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 hidden md:block">
      {particles.map((p) => (
        <div
          key={p.id}
          className={prefersReduced ? '' : 'particle-rise'}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 204, 0, 0.4)',
            willChange: prefersReduced ? 'auto' : 'transform',
            '--rise-duration': `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
