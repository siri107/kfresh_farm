import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// 0 = no scroll motion, 0.35 = gentle (phones), 1 = full
export default function useMotionLevel() {
  const reduced = useReducedMotion();
  const [small, setSmall] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const on = (e) => setSmall(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced ? 0 : small ? 0.35 : 1;
}
