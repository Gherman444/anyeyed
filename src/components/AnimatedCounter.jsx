import { useRef, useEffect } from 'react';
import { animate } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function AnimatedCounter({ from, to, duration = 2, className, suffix = '' }) {
  const nodeRef = useRef();
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    if (prefersReduced) {
      node.textContent = to + suffix;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate(from, to, {
            duration,
            ease: 'easeOut',
            onUpdate(value) {
              node.textContent = Math.round(value) + suffix;
            },
          });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [from, to, duration, suffix, prefersReduced]);

  return (
    <span ref={nodeRef} className={className}>
      {prefersReduced ? to + suffix : from + suffix}
    </span>
  );
}
