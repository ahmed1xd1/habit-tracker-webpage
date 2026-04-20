import React from 'react';
import { Trophy, Shield, Zap, Award, TrendingUp } from 'lucide-react';

const StatsTab = ({ 
  availableShields, 
  weeklyProgress, 
  habits, 
  calculateStreak 
}) => {
  return (
    <div className="animate-fade-in space-y-6">
       <div className="bg-gradient-to-br from-[#3d362e] to-[#5a5246] dark:from-[#1c1917] dark:to-[#292524] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
         <Trophy size={100} className="absolute -right-4 -bottom-4 text-white opacity-10" />
         <div className="flex justify-between items-start mb-1">
           <h2 className="text-xl font-black">Your Legacy</h2>
           <div className="bg-orange-500/20 text-orange-300 border border-orange-500/30 px-2 py-0.5 rounded flex items-center gap-1 text-[10px] font-bold">
             <Shield size={10} /> {availableShields} Shields Left
           </div>
         </div>
         <p className="text-xs text-gray-300 mb-4 opacity-90">Consistency is your superpower.</p>
         
         <div className="flex gap-4">
           <div className="bg-white/10 dark:bg-black/20 rounded-xl p-3 flex-1 backdrop-blur-sm border border-white/10 dark:border-white/5">
             <div className="flex items-center gap-2 text-orange-300 mb-1">
               <Zap size={14} /> <span className="text-[10px] font-bold uppercase tracking-wider">Avg Streak</span>
             </div>
             <span className="text-2xl font-black">4 <span className="text-sm font-normal opacity-70">days</span></span>
           </div>
           <div className="bg-white/10 dark:bg-black/20 rounded-xl p-3 flex-1 backdrop-blur-sm border border-white/10 dark:border-white/5">
             <div className="flex items-center gap-2 text-[#76c2bc] dark:text-[#5ca09a] mb-1">
               <Award size={14} /> <span className="text-[10px] font-bold uppercase tracking-wider">Completion</span>
             </div>
             <span className="text-2xl font-black">{weeklyProgress}<span className="text-sm font-normal opacity-70">%</span></span>
           </div>
         </div>
       </div>

       <div className="space-y-4 pt-2">
         {habits.filter(h => h.name.trim() !== '').map(habit => {
           const maxStreak = calculateStreak(habit.progress, habit.target);
           const totalCompletedDays = habit.progress.filter(p => p >= habit.target || p === 'shield').length;
           const completionRate = Math.round((totalCompletedDays / 28) * 100);
           
           return (
             <div key={habit.id} className="bg-white dark:bg-[#1c1917] border border-[#e0ddd8] dark:border-[#44403c] p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
               <div className="flex justify-between items-center mb-3">
                 <div className="flex flex-col">
                   <span className="font-bold text-[#4a4238] dark:text-[#e7e5e4] text-sm">{habit.name}</span>
                   <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 mt-0.5 flex items-center gap-1">
                     <TrendingUp size={10}/> Best Streak: {maxStreak} 🔥
                   </span>
                 </div>
                 <div className="bg-[#f4f3f0] dark:bg-[#292524] px-2 py-1 rounded-md">
                   <span className="text-xs font-black text-[#4a4238] dark:text-[#e7e5e4]">{completionRate}%</span>
                 </div>
               </div>
               <div className="w-full bg-gray-100 dark:bg-[#292524] rounded-full h-2 overflow-hidden">
                 <div className="bg-[#c49a45] dark:bg-[#daba6a] h-full rounded-full transition-all duration-1000" style={{ width: `${completionRate}%` }} />
               </div>
             </div>
           );
         })}
       </div>
    </div>
  );
};

export default StatsTab;
