import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NuminaLogo } from './Logo';

export const StartupScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const messages = [
    "Initializing data streams...",
    "Synchronizing financial instruments...",
    "Activating signal detection engine...",
    "System Ready."
  ];

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 800),
      setTimeout(() => setStep(2), 1600),
      setTimeout(() => setStep(3), 2400),
      setTimeout(() => onComplete(), 3500)
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-50 bg-terminal-bg flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="mb-8"
      >
        <NuminaLogo className="w-24 h-24" />
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-4xl font-bold tracking-[0.3em] text-white mb-2 glow-text"
      >
        NUMINA
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 0.8 }}
        className="text-xs uppercase tracking-widest mb-12"
      >
        Global Market Intelligence Command Center
      </motion.p>

      <div className="h-20 flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-numina-purple font-mono text-sm tracking-wider"
          >
            {messages[step]}
          </motion.div>
        </AnimatePresence>
        
        <div className="mt-4 w-48 h-1 bg-zinc-900 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${(step + 1) * 25}%` }}
            className="h-full bg-numina-purple shadow-[0_0_10px_#8b5cf6]"
          />
        </div>
      </div>
    </motion.div>
  );
};
