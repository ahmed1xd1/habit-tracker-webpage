import React from 'react';

const WeekSelector = ({ currentWeek, setCurrentWeek, weekThemes }) => {
  return (
    <div className="flex justify-between mb-6 gap-2">
      {[1, 2, 3, 4].map(weekNum => (
        <button
          key={weekNum}
          onClick={() => setCurrentWeek(weekNum)}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
            currentWeek === weekNum 
              ? `${weekThemes[weekNum].bg} text-white border-transparent shadow-md transform -translate-y-0.5` 
              : 'border-gray-200 dark:border-[#44403c] text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-[#292524]'
          }`}
        >
          Week {weekNum}
        </button>
      ))}
    </div>
  );
};

export default WeekSelector;
