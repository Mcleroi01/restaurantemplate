import React from 'react';
import { motion } from 'framer-motion';

interface ElegantTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

const ElegantTitle: React.FC<ElegantTitleProps> = ({ 
  title,
  subtitle,
  className = ''
}) => {
  return (
    <div className={`text-center mb-12 ${className}`}>
      {subtitle && (
        <motion.p 
          className="text-amber-600 font-medium mb-2 uppercase tracking-widest text-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {subtitle}
        </motion.p>
      )}
      
      <motion.h2 
        className="text-4xl md:text-5xl font-display font-bold text-dark mb-6 relative inline-block"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <span className="relative z-10">
          {title}
          <span className="absolute bottom-2 left-0 w-full h-3 bg-amber-100 opacity-70 -z-10 transform rotate-1" />
        </span>
      </motion.h2>
      
      <motion.div 
        className="w-24 h-1 bg-amber-500 mx-auto mt-6"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      />
    </div>
  );
};

export default ElegantTitle;
