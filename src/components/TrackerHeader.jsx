import React from 'react';

const TrackerHeader = ({ currentWeek, theme, daysOfWeek, habits }) => {
  return (
    <div className={`border-2 border-dashed rounded-xl px-4 py-2 mb-6 flex justify-between items-center ${theme.border} bg-white dark:bg-[#1c1917] shadow-sm`}>
      <span className={`font-bold text-sm ${theme.text}`}>Wk {currentWeek}</span>
      <div className="flex justify-between w-[190px]">
        {daysOfWeek.map((day, idx) => {
           const absoluteIndex = ((currentWeek - 1) * 7) + idx;
           const isDayPerfect = habits.every(h => h.name.trim() === '' || h.progress[absoluteIndex] >= h.target || h.progress[absoluteIndex] === 'shield');
           
           return (
            <span key={idx} className={`w-6 text-center text-[10px] font-bold transition-colors ${isDayPerfect && habits.length > 0 ? theme.text : 'text-gray-400 dark:text-gray-500'}`}>
              {day}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default TrackerHeader;
