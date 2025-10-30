import React from 'react';
import { motion } from 'framer-motion';

const pageVariants = {
  initial: {
    opacity: 0,
    rotateY: 90,
    transition: { duration: 0.4, ease: 'easeInOut' }
  },
  in: {
    opacity: 1,
    rotateY: 0,
    transition: { duration: 0.4, ease: 'easeInOut' }
  },
  out: {
    opacity: 0,
    rotateY: -90,
    transition: { duration: 0.4, ease: 'easeInOut' }
  }
};

const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      style={{ transformOrigin: 'center' }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
