import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// One short fade and rise when a block first scrolls into view.
const Reveal = ({ children, as = 'div', delay = 0, className = '', ...rest }) => {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-64px' }}
      transition={{ duration: 0.4, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
