import { motion, useReducedMotion } from 'framer-motion';

/**
 * The site's only animation: opacity 0 → 1, y 12 → 0, once, on enter.
 * One per section. No parallax, no scroll-jacking.
 * Returns a plain div when the visitor prefers reduced motion.
 */
export default function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as] || motion.div;

  if (reduceMotion) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
    >
      {children}
    </Tag>
  );
}
