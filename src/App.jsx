import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useHabits } from './hooks/useHabits';
import CelebrationOverlay from './components/CelebrationOverlay';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import WeekSelector from './components/WeekSelector';
import TrackerHeader from './components/TrackerHeader';
import HabitRow from './components/HabitRow';
import StatsTab from './components/StatsTab';

const HabitTrackerApp = () => {
  const [activeTab, setActiveTab] = useState('habits');
  
  const {
    currentWeek, setCurrentWeek,
    showCelebration,
    greeting,
    showHistoryMenu, setShowHistoryMenu,
    isDarkMode, setIsDarkMode,
    draftNotes,
    history,
    currentMonthId, setCurrentMonthId,
    habits,
    monthName,
    availableShields,
    calculateStreak,
    calculateWeeklyProgress,
    updateMonthName,
    toggleProgress,
    handleUseShield,
    updateHabitName,
    handleDraftChange,
    addHabitNote,
    deleteHabitNote,
    toggleHabitSettings,
    changeTarget,
    addEmptyHabitRow,
    deleteHabit,
    startNewMonth
  } = useHabits();

  // Classic Paper Themes
  const weekThemes = {
    1: { border: 'border-[#76c2bc] dark:border-[#5ca09a]', text: 'text-[#76c2bc] dark:text-[#88d4ce]', bg: 'bg-[#76c2bc] dark:bg-[#5ca09a]', activeCircle: 'bg-[#76c2bc] border-[#76c2bc] dark:bg-[#5ca09a] dark:border-[#5ca09a]', ring: 'ring-[#76c2bc]/30 dark:ring-[#5ca09a]/30' },
    2: { border: 'border-[#d98c92] dark:border-[#b87177]', text: 'text-[#d98c92] dark:text-[#ebaab0]', bg: 'bg-[#d98c92] dark:bg-[#b87177]', activeCircle: 'bg-[#d98c92] border-[#d98c92] dark:bg-[#b87177] dark:border-[#b87177]', ring: 'ring-[#d98c92]/30 dark:ring-[#b87177]/30' },
    3: { border: 'border-[#c49a45] dark:border-[#a37d32]', text: 'text-[#c49a45] dark:text-[#daba6a]', bg: 'bg-[#c49a45] dark:bg-[#a37d32]', activeCircle: 'bg-[#c49a45] border-[#c49a45] dark:bg-[#a37d32] dark:border-[#a37d32]', ring: 'ring-[#c49a45]/30 dark:ring-[#a37d32]/30' },
    4: { border: 'border-[#485b8c] dark:border-[#384975]', text: 'text-[#485b8c] dark:text-[#6c82bd]', bg: 'bg-[#485b8c] dark:bg-[#384975]', activeCircle: 'bg-[#485b8c] border-[#485b8c] dark:bg-[#384975] dark:border-[#384975]', ring: 'ring-[#485b8c]/30 dark:ring-[#384975]/30' },
  };

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const theme = weekThemes[currentWeek];
  const weeklyProgress = calculateWeeklyProgress();

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-[#e8e6e1] dark:bg-[#0c0a09] flex justify-center font-sans text-[#4a4238] dark:text-[#e7e5e4] transition-colors duration-500">
        
        <CelebrationOverlay show={showCelebration} />

        <div className="w-full max-w-md bg-white dark:bg-[#1c1917] shadow-2xl min-h-screen relative flex flex-col overflow-hidden transition-colors duration-500">
          
          <Header 
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            showHistoryMenu={showHistoryMenu}
            setShowHistoryMenu={setShowHistoryMenu}
            monthName={monthName}
            history={history}
            currentMonthId={currentMonthId}
            setCurrentMonthId={setCurrentMonthId}
            setCurrentWeek={setCurrentWeek}
            startNewMonth={startNewMonth}
          />

          <div className="px-6 relative z-20">
            <div className="flex gap-6 border-b border-gray-100 dark:border-[#292524] pb-2 mb-2">
              <button 
                onClick={() => setActiveTab('habits')}
                className={`text-sm font-bold transition-colors relative ${activeTab === 'habits' ? 'text-[#3d362e] dark:text-white' : 'text-gray-400 dark:text-gray-500'}`}
              >
                Tracker
                {activeTab === 'habits' && <div className="absolute -bottom-[10px] left-0 w-full h-0.5 bg-[#3d362e] dark:bg-white rounded-t-full"></div>}
              </button>
              <button 
                onClick={() => setActiveTab('stats')}
                className={`text-sm font-bold transition-colors relative ${activeTab === 'stats' ? 'text-[#3d362e] dark:text-white' : 'text-gray-400 dark:text-gray-500'}`}
              >
                Insights
                {activeTab === 'stats' && <div className="absolute -bottom-[10px] left-0 w-full h-0.5 bg-[#3d362e] dark:bg-white rounded-t-full"></div>}
              </button>
            </div>
          </div>

          {showHistoryMenu && (
             <div className="fixed inset-0 z-10" onClick={() => setShowHistoryMenu(false)}></div>
          )}

          <main className="flex-1 overflow-y-auto px-6 pb-24 pt-4 relative z-0">
            
            {activeTab === 'habits' && (
              <div className="animate-fade-in">
                
                <SummaryCard 
                  monthName={monthName}
                  updateMonthName={updateMonthName}
                  availableShields={availableShields}
                  greeting={greeting}
                  weeklyProgress={weeklyProgress}
                />

                <WeekSelector 
                  currentWeek={currentWeek}
                  setCurrentWeek={setCurrentWeek}
                  weekThemes={weekThemes}
                />

                <TrackerHeader 
                  currentWeek={currentWeek}
                  theme={theme}
                  daysOfWeek={daysOfWeek}
                  habits={habits}
                />

                <div className="space-y-6">
                  {habits.map((habit) => (
                    <HabitRow 
                      key={habit.id}
                      habit={habit}
                      currentWeek={currentWeek}
                      theme={theme}
                      daysOfWeek={daysOfWeek}
                      toggleProgress={toggleProgress}
                      deleteHabit={deleteHabit}
                      updateHabitName={updateHabitName}
                      toggleHabitSettings={toggleHabitSettings}
                      calculateStreak={calculateStreak}
                      availableShields={availableShields}
                      handleUseShield={handleUseShield}
                      changeTarget={changeTarget}
                      draftNotes={draftNotes}
                      handleDraftChange={handleDraftChange}
                      addHabitNote={addHabitNote}
                      deleteHabitNote={deleteHabitNote}
                    />
                  ))}
                </div>

                <button 
                  onClick={addEmptyHabitRow}
                  className="mt-8 w-full flex items-center justify-center gap-2 text-sm font-bold text-[#8c8273] dark:text-[#a8a29e] hover:text-[#4a4238] dark:hover:text-white hover:bg-[#e8e6e1] dark:hover:bg-[#292524] transition-colors bg-[#f4f3f0] dark:bg-[#1c1917] py-3 rounded-xl border border-dashed border-[#d1cdc7] dark:border-[#44403c]"
                >
                  <Plus size={18} /> Add a New Habit
                </button>
              </div>
            )}

            {activeTab === 'stats' && (
              <StatsTab 
                availableShields={availableShields}
                weeklyProgress={weeklyProgress}
                habits={habits}
                calculateStreak={calculateStreak}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default HabitTrackerApp;
