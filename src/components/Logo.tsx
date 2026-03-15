import React from 'react';
import { motion } from 'motion/react';

export const NuminaLogo = ({ className = "w-8 h-8", glow = true }: { className?: string, glow?: boolean }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {glow && (
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-numina-purple blur-xl rounded-full"
        />
      )}
      <svg viewBox="0 0 100 100" className="relative w-full h-full fill-none stroke-numina-purple stroke-[6]">
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          d="M20 20 L80 20 L80 80 L20 80 Z"
          className="opacity-50"
        />
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          d="M40 40 L60 40 L60 60 L40 60 Z"
        />
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
          d="M10 50 L30 50 M70 50 L90 50 M50 10 L50 30 M50 70 L50 90"
        />
      </svg>
    </div>
  );
};
