import React from 'react';
import { motion } from 'framer-motion';

interface CursiveTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const CursiveText: React.FC<CursiveTextProps> = ({ 
  children, 
  className = '',
  delay = 0
}) => {
  return (
    <motion.span 
      className={`font-cursive text-3xl md:text-4xl text-amber-800 leading-tight ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.16, 1, 0.3, 1] // Courbe de vitesse personnalisée pour un effet fluide
      }}
      style={{
        textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
      }}
    >
      {children}
    </motion.span>
  );
};

export default CursiveText;
