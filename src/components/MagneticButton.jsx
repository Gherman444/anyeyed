import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({ children, className, onClick, 'aria-label': ariaLabel, type = 'button', disabled = false }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!ref.current) return;
      const { clientX, clientY } = e;
      const { height, width, left, top } = ref.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;

      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      const triggerRadius = Math.max(width, height) / 2 + 80;

      if (distance < triggerRadius) {
        setPosition({
          x: (distanceX / triggerRadius) * 12,
          y: (distanceY / triggerRadius) * 12,
        });
      } else {
        setPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener('mousemove', handlePointerMove);
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, []);

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'tween', duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
