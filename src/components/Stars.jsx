import { useMemo } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function Stars() {
  const prefersReduced = usePrefersReducedMotion();

  const stars = useMemo(
    () =>
      Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? '#FFCC00' : '#ffffff',
        opacity: Math.random() * 0.6 + 0.2,
        moveX: (Math.random() - 0.5) * 50,
        moveY: (Math.random() - 0.5) * 50,
        duration: Math.random() * 4 + 4,
        delay: Math.random() * 5,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 hidden md:block">
      {stars.map((s) => (
        <div
          key={s.id}
          className={prefersReduced ? '' : 'star-drift'}
          style={{
            position: 'absolute',
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            backgroundColor: s.color,
            opacity: s.opacity,
            willChange: prefersReduced ? 'auto' : 'transform',
            '--drift-x': `${s.moveX}px`,
            '--drift-y': `${s.moveY}px`,
            '--drift-duration': `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
