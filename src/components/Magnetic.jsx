import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useMotionPref from '../hooks/useMotionPref';

// L'area sensibile resta ferma; soltanto il contenuto segue il puntatore.
export default function Magnetic({ children, strength = 0.18 }) {
  const ref = useRef(null);
  const reduce = useMotionPref();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 });

  useEffect(() => {
    if (reduce) {
      x.set(0);
      y.set(0);
    }
  }, [reduce, x, y]);

  const onMove = (event) => {
    if (reduce || event.pointerType !== 'mouse' || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((event.clientX - left - width / 2) * strength);
    y.set((event.clientY - top - height / 2) * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} onPointerCancel={onLeave} className="-m-2 inline-flex p-2">
      <motion.span style={{ x: reduce ? 0 : sx, y: reduce ? 0 : sy }} className="inline-flex">
        {children}
      </motion.span>
    </span>
  );
}
