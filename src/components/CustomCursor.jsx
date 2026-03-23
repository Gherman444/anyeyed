import { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const mouseX = useSpring(0, { stiffness: 300, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 300, damping: 25 });
  const [isHovering, setIsHovering] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(pointer: fine)');
    setHasFinePointer(mql.matches);

    const handler = (e) => setHasFinePointer(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!hasFinePointer) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName?.toLowerCase() === 'a' ||
        target.tagName?.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [hasFinePointer, mouseX, mouseY]);

  if (!hasFinePointer) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full z-[999999] pointer-events-none border-[#FFCC00]"
      style={{
        x: mouseX,
        y: mouseY,
        translateX: '-50%',
        translateY: '-50%',
        willChange: 'transform',
      }}
      animate={{
        width: isHovering ? 50 : 20,
        height: isHovering ? 50 : 20,
        backgroundColor: isHovering ? 'transparent' : '#FFCC00',
        borderWidth: isHovering ? 2 : 0,
      }}
      transition={{ duration: 0.2 }}
    />
  );
}
