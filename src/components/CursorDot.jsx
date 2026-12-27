import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorDot() {
  const [visible, setVisible] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 18, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 18, mass: 0.4 });

  useEffect(() => {
    const onMove = (e) => {
      setVisible(true);
      mouseX.set(e.clientX - 6);
      mouseY.set(e.clientY - 6);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-8 left-8 z-[9999] hidden h-3 w-3 rounded-full bg-[#4dff00] shadow-[0_0_14px_4px_rgba(77,255,0,0.65)] md:block"
    />
  );
}
