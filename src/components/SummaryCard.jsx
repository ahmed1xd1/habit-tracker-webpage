import React from 'react';
import { Shield } from 'lucide-react';

const SummaryCard = ({ 
  monthName, 
  updateMonthName, 
  availableShields, 
  greeting, 
  weeklyProgress 
}) => {
  return (
    <div className="mb-8 bg-[#faf9f7] dark:bg-[#292524] rounded-2xl p-4 border border-[#e0ddd8] dark:border-[#44403c] shadow-sm relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/40 dark:from-white/5 to-transparent rounded-full -mr-10 -mt-10 pointer-events-none"></div>
      
      <div className="flex justify-between items-start mb-2 relative z-10">
        <div className="flex items-center gap-2">
          <input 
            type="text" 
            value={monthName}
            onChange={(e) => updateMonthName(e.target.value)}
            className="text-lg font-black text-[#c49a45] dark:text-[#daba6a] bg-transparent focus:outline-none border-b border-dashed border-[#c49a45] dark:border-[#daba6a] w-24"
            placeholder="Month Name"
          />
        </div>
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/30 px-2 py-1 rounded-md flex items-center gap-1.5" title="Available Shields">
          <Shield size={14} className="text-orange-400 dark:text-orange-500" />
          <span className="text-xs font-black text-orange-600 dark:text-orange-400">{availableShields}</span>
        </div>
      </div>

      <h2 className="text-sm font-bold text-[#3d362e] dark:text-white flex items-center gap-2">
        {greeting}, Champion ☀️
      </h2>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 mt-1">Keep your momentum going. You're doing great!</p>
      
      <div className="flex items-center gap-3 relative z-10">
        <div className="flex-1 h-2 bg-gray-200 dark:bg-[#44403c] rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-1000 ease-out bg-[#3d362e] dark:bg-white" 
            style={{ width: `${weeklyProgress}%` }}
          />
        </div>
        <span className="text-xs font-bold text-[#3d362e] dark:text-white w-10 text-right">{weeklyProgress}%</span>
      </div>
    </div>
  );
};

export default SummaryCard;
