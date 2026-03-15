import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { StartupScreen } from './components/StartupScreen';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [isBooted, setIsBooted] = useState(false);

  return (
    <div className="min-h-screen bg-terminal-bg selection:bg-numina-purple/30 selection:text-numina-purple">
      <AnimatePresence mode="wait">
        {!isBooted ? (
          <StartupScreen key="startup" onComplete={() => setIsBooted(true)} />
        ) : (
          <Dashboard key="dashboard" />
        )}
      </AnimatePresence>
    </div>
  );
}
