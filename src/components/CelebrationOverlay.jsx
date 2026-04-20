import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const CelebrationOverlay = ({ show }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center bg-white/60 dark:bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#1c1917] px-8 py-6 rounded-3xl shadow-2xl flex flex-col items-center transform scale-110 transition-transform border border-gray-100 dark:border-gray-800">
        <div className="relative">
          <CheckCircle2 size={64} className="text-[#76c2bc] dark:text-[#5ca09a] mb-3 relative z-10" />
          <div className="absolute inset-0 bg-[#76c2bc] dark:bg-[#5ca09a] opacity-20 rounded-full animate-ping"></div>
        </div>
        <h2 className="text-2xl font-black text-[#4a4238] dark:text-white tracking-tight">Perfect Day!</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">You're unstoppable 🔥</p>
      </div>
    </div>
  );
};

export default CelebrationOverlay;
