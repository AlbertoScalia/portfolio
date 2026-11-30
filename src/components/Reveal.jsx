import { motion } from 'framer-motion';
import useMotionPref from '../hooks/useMotionPref';

// Entrata morbida quando l'elemento compare nel viewport (una sola volta).
// Con "riduci movimento" attivo mostra subito il contenuto.
// Le altre props (onSubmit, aria-label, id...) vengono inoltrate all'elemento.
export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const reduce = useMotionPref();
  const Tag = motion[as];
  return (
    <Tag
      {...rest}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      animate={reduce ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </Tag>
  );
}
