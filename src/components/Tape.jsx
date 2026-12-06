import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useMotionPref from '../hooks/useMotionPref';

const WORDS = ['Editorial design', 'Visual identity', 'Packaging', 'Typography', 'UX/UI', 'Prototyping'];

function Track({ progress, from, to, reduce, outlined = false }) {
  const x = useTransform(progress, [0, 1], [from, to]);
  return (
    <div className={outlined ? 'tape-outline' : 'tape-solid'}>
      <motion.div style={{ x: reduce ? from : x }} className="flex w-max items-center whitespace-nowrap">
        {[0, 1, 2].flatMap((set) => WORDS.map((word) => (
          <span key={`${set}-${word}`} className="tape-word">
            {word}<span className="tape-dot" />
          </span>
        )))}
      </motion.div>
    </div>
  );
}

export default function Tape() {
  const ref = useRef(null);
  const reduce = useMotionPref();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return (
    <section ref={ref} aria-hidden="true" className="tape-section overflow-hidden">
      <Track progress={scrollYProgress} reduce={reduce} from="0%" to="-8%" />
      <Track progress={scrollYProgress} reduce={reduce} from="-16%" to="-8%" outlined />
    </section>
  );
}
