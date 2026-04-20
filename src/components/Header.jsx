import React from 'react';
import { Sparkles, Sun, Moon, Calendar, ChevronDown, CheckCircle2, Plus } from 'lucide-react';

const Header = ({ 
  isDarkMode, 
  setIsDarkMode, 
  showHistoryMenu, 
  setShowHistoryMenu, 
  monthName, 
  history, 
  currentMonthId, 
  setCurrentMonthId, 
  setCurrentWeek, 
  startNewMonth 
}) => {
  return (
    <div className="pt-8 px-6 pb-2 relative z-20">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#3d362e] to-[#5a5246] dark:from-[#292524] dark:to-[#44403c] p-2 rounded-xl shadow-[0_4px_10px_rgba(61,54,46,0.2)] transform -rotate-3 hover:rotate-0 transition-transform cursor-pointer">
            <Sparkles size={18} className="text-[#fdfcfa]" />
          </div>
          <h1 className="text-2xl tracking-tight text-[#3d362e] dark:text-white cursor-default">
            <span className="font-black">Habit</span>
            <span className="font-light italic opacity-70 ml-1">Tracker</span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-[#faf9f7] dark:bg-[#292524] border border-[#e0ddd8] dark:border-[#44403c] text-[#c49a45] shadow-inner hover:scale-105 transition-transform"
          >
            {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <div className="relative">
            <button 
              onClick={() => setShowHistoryMenu(!showHistoryMenu)}
              className="flex items-center gap-1.5 bg-[#faf9f7] dark:bg-[#292524] px-3 py-1.5 rounded-full border border-[#e0ddd8] dark:border-[#44403c] shadow-inner transition-colors hover:border-[#c49a45] dark:hover:border-[#c49a45] group"
            >
              <Calendar size={14} className="text-[#c49a45] group-hover:animate-pulse" />
              <span className="text-sm font-bold text-[#4a4238] dark:text-[#e7e5e4] max-w-[60px] truncate">{monthName}</span>
              <ChevronDown size={14} className="text-gray-400" />
            </button>

            {showHistoryMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#292524] border border-[#e0ddd8] dark:border-[#44403c] rounded-xl shadow-xl z-50 animate-fade-in overflow-hidden">
                <div className="p-2 border-b border-gray-100 dark:border-[#44403c] bg-[#faf9f7] dark:bg-[#1c1917]">
                  <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-2">History</span>
                </div>
                <div className="max-h-[200px] overflow-y-auto">
                  {history.map((month) => (
                    <button
                      key={month.id}
                      onClick={() => {
                        setCurrentMonthId(month.id);
                        setShowHistoryMenu(false);
                        setCurrentWeek(1); 
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors
                        ${currentMonthId === month.id ? 'bg-[#f4f3f0] dark:bg-[#44403c] font-bold text-[#3d362e] dark:text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1c1917]'}
                      `}
                    >
                      {month.name}
                      {currentMonthId === month.id && <CheckCircle2 size={14} className="text-[#76c2bc]" />}
                    </button>
                  ))}
                </div>
                <div className="p-2 border-t border-gray-100 dark:border-[#44403c] bg-gray-50 dark:bg-[#1c1917]">
                  <button 
                    onClick={startNewMonth}
                    className="w-full flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#3d362e] dark:bg-[#44403c] hover:bg-[#2a251f] dark:hover:bg-[#57534e] py-2 rounded-lg transition-colors shadow-sm"
                  >
                    <Plus size={16} /> New Month
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
