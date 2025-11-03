import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollContainer = ({ children, className = '' }) => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity, scale }}
      className={`min-h-screen relative ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default ScrollContainer;