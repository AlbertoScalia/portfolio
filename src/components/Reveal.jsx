import { motion } from 'framer-motion';
import useMotionPref from '../hooks/useMotionPref';

export default function Reveal({ as = 'div', delay = 0, className = '', children, ...rest }) {
  const reduce = useMotionPref();
  const Tag = motion[as];
  return (
    <Tag {...rest}
      initial={reduce ? false : { opacity: 1, y: 12 }}
      animate={reduce ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -3% 0px' }}
      transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : Math.min(delay, 0.12), ease: [0.16, 1, 0.3, 1] }}
      className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
