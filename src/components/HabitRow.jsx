import React from 'react';
import { Flame, Trash2, Settings, Shield, CheckCircle2, Target, MessageSquare, Send } from 'lucide-react';

const HabitRow = ({ 
  habit, 
  currentWeek, 
  theme, 
  daysOfWeek, 
  toggleProgress, 
  deleteHabit, 
  updateHabitName, 
  toggleHabitSettings, 
  calculateStreak,
  availableShields,
  handleUseShield,
  changeTarget,
  draftNotes,
  handleDraftChange,
  addHabitNote,
  deleteHabitNote
}) => {
  const currentStreak = calculateStreak(habit.progress, habit.target);
  
  return (
    <div className="group flex flex-col relative">
      <div className="flex justify-between items-end pb-1 relative z-10">
        <div className="flex-1 flex flex-col pr-3 group-hover:pr-1 relative">
          {habit.name.trim() !== '' && currentStreak > 0 && (
            <div className="absolute -top-4 left-0 flex items-center gap-1 opacity-80">
              <span className="text-[9px] font-bold text-orange-500 dark:text-orange-400 flex items-center bg-orange-50 dark:bg-orange-900/20 px-1.5 py-0.5 rounded-full border border-orange-100 dark:border-orange-800/30">
                <Flame size={10} className="mr-0.5"/> {currentStreak}
              </span>
            </div>
          )}

          <button 
            onClick={() => deleteHabit(habit.id)}
            className="absolute -left-6 bottom-1 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 transition-opacity p-1"
            title="Delete Habit"
          >
            <Trash2 size={14} />
          </button>
          
          <div className="flex-1 flex items-center mt-2">
            <input 
              type="text" 
              value={habit.name}
              onChange={(e) => updateHabitName(habit.id, e.target.value)}
              className={`w-full bg-transparent focus:outline-none py-1 text-sm font-medium ${currentStreak > 3 ? 'text-[#3d362e] dark:text-white' : 'text-[#6b6255] dark:text-[#a8a29e]'} placeholder-gray-300 dark:placeholder-[#52525b]`}
              placeholder="Add a habit..."
            />
            
            <button 
              onClick={() => toggleHabitSettings(habit.id)}
              className={`ml-2 mb-1 transition-colors ${(habit.notes && habit.notes.length > 0) || habit.showSettings || habit.target > 1 ? theme.text : 'text-gray-200 dark:text-[#52525b] hover:text-gray-400 dark:hover:text-[#a8a29e]'}`}
            >
              <Settings size={14} />
            </button>
          </div>
          <div className="w-full border-b border-dashed border-[#d1cdc7] dark:border-[#44403c] mt-0.5"></div>
        </div>

        <div className="flex justify-between w-[190px] pb-1 pl-2">
          {daysOfWeek.map((_, dayIdx) => {
            const absoluteIndex = ((currentWeek - 1) * 7) + dayIdx;
            const currentProgress = habit.progress[absoluteIndex];
            
            const isShielded = currentProgress === 'shield';
            const isCompleted = isShielded || currentProgress >= habit.target;
            const fillPercentage = habit.target > 1 && !isCompleted && currentProgress > 0 && !isShielded
              ? (currentProgress / habit.target) * 100
              : 0;

            return (
              <button 
                key={dayIdx}
                onClick={() => toggleProgress(habit.id, dayIdx)}
                className={`relative w-[22px] h-[22px] rounded-full border-2 transition-all duration-300 flex items-center justify-center overflow-hidden transform hover:scale-110 active:scale-90
                  ${isShielded
                    ? `bg-orange-400 border-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.4)]`
                    : isCompleted 
                      ? `${theme.activeCircle} shadow-[0_0_8px_rgba(0,0,0,0.1)] ring-2 ring-offset-1 ${theme.ring} dark:ring-offset-[#1c1917]` 
                      : 'border-[#d1cdc7] dark:border-[#52525b] bg-[#fdfcfa] dark:bg-[#1c1917] hover:border-gray-400 dark:hover:border-gray-400'
                  }
                `}
              >
                {isShielded && <Shield size={12} strokeWidth={3} className="text-white z-10" />}
                {isCompleted && !isShielded && <CheckCircle2 size={12} strokeWidth={4} className="text-white z-10" />}
                {fillPercentage > 0 && !isCompleted && (
                  <div 
                    className={`absolute bottom-0 w-full opacity-40 ${theme.bg}`} 
                    style={{ height: `${fillPercentage}%` }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {habit.showSettings && (
        <div className="mt-2 bg-[#faf9f7] dark:bg-[#292524] border border-[#e0ddd8] dark:border-[#44403c] rounded-xl p-3 animate-fade-in shadow-sm w-full flex flex-col gap-3 relative z-0 transition-colors duration-500 overflow-hidden box-border">
          <div className="absolute -top-1.5 left-1/4 w-3 h-3 bg-[#faf9f7] dark:bg-[#292524] border-t border-l border-[#e0ddd8] dark:border-[#44403c] transform rotate-45"></div>
          
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
               <span className="text-xs font-semibold text-[#4a4238] dark:text-[#e7e5e4] flex items-center gap-1 w-16">
                 <Target size={14} className={theme.text}/> Goal:
               </span>
               <div className="flex items-center bg-white dark:bg-[#1c1917] rounded-lg border border-[#e0ddd8] dark:border-[#44403c] shadow-sm">
                 <button onClick={() => changeTarget(habit.id, -1)} className="px-3 py-1 text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#44403c] rounded-l-lg transition-colors font-bold">-</button>
                 <span className="text-sm font-bold w-6 text-center text-[#4a4238] dark:text-white">{habit.target}</span>
                 <button onClick={() => changeTarget(habit.id, 1)} className="px-3 py-1 text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#44403c] rounded-r-lg transition-colors font-bold">+</button>
               </div>
            </div>
            
            <button 
              onClick={() => handleUseShield(habit.id)}
              disabled={availableShields <= 0}
              className={`flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border flex-1 sm:flex-none ${
                availableShields > 0 
                  ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800/50 hover:bg-orange-100 dark:hover:bg-orange-900/40' 
                  : 'bg-gray-100 dark:bg-[#1c1917] text-gray-400 border-gray-200 dark:border-[#44403c] opacity-50 cursor-not-allowed'
              }`}
            >
              <Shield size={12} /> Protect Streak
            </button>
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-dashed border-gray-200 dark:border-[#44403c]">
             <span className="text-xs font-semibold text-[#4a4238] dark:text-[#e7e5e4] flex items-center gap-1">
               <MessageSquare size={14} className={theme.text}/> Notes & Journal:
             </span>
             
             {habit.notes && habit.notes.length > 0 && (
               <div className="max-h-24 overflow-y-auto pr-1 space-y-2 mb-1 scrollbar-thin">
                 {habit.notes.map(note => (
                   <div key={note.id} className="bg-white dark:bg-[#1c1917] border border-[#e0ddd8] dark:border-[#44403c] p-2 rounded-lg shadow-sm relative group flex flex-col">
                     <div className="flex justify-between items-center mb-1">
                       <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500">{note.date}</span>
                       <button onClick={() => deleteHabitNote(habit.id, note.id)} className="text-gray-300 dark:text-zinc-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Trash2 size={12} />
                       </button>
                     </div>
                     <p className="text-xs text-[#6b6255] dark:text-[#a8a29e] leading-relaxed break-words">{note.text}</p>
                   </div>
                 ))}
               </div>
             )}

             <div className="flex gap-2 items-end">
               <textarea
                 value={draftNotes[habit.id] || ''}
                 onChange={(e) => handleDraftChange(habit.id, e.target.value)}
                 placeholder="Write a new note for today..."
                 className="flex-1 w-full bg-white dark:bg-[#1c1917] border border-[#e0ddd8] dark:border-[#44403c] text-xs focus:outline-none focus:border-[#c49a45] dark:focus:border-[#daba6a] resize-none p-2 min-h-[40px] text-[#6b6255] dark:text-[#a8a29e] placeholder-gray-300 dark:placeholder-[#52525b] rounded-lg shadow-sm"
               />
               <button 
                 onClick={() => addHabitNote(habit.id)}
                 disabled={!draftNotes[habit.id] || draftNotes[habit.id].trim() === ''}
                 className="bg-[#3d362e] dark:bg-[#44403c] text-white px-3 py-2 rounded-lg hover:bg-[#2a251f] dark:hover:bg-[#57534e] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm h-[40px] flex items-center justify-center shrink-0"
               >
                 <Send size={14} />
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitRow;
