import { motion } from 'framer-motion';

/**
 * Scroll-reveal wrapper using framer-motion's whileInView.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  ...rest
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
