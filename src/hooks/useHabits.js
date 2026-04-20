import { useState, useEffect } from 'react';

export const useHabits = () => {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showHistoryMenu, setShowHistoryMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [draftNotes, setDraftNotes] = useState({});

  const [history, setHistory] = useState([
    {
      id: 'month-1',
      name: 'April',
      shields: 3, 
      habits: [
        { id: 1, name: 'Pray on time', notes: [], showSettings: false, target: 5, progress: Array(28).fill(0) },
        { id: 2, name: 'Drink Water (Cups)', notes: [{ id: 1, text: 'Keep bottle on desk', date: 'Apr 20' }], showSettings: false, target: 4, progress: Array(28).fill(0) },
        { id: 3, name: 'Study Programming', notes: [], showSettings: false, target: 1, progress: Array(28).fill(0) },
        { id: 4, name: 'Read 10 pages', notes: [], showSettings: false, target: 1, progress: Array(28).fill(0) },
      ]
    }
  ]);
  
  const [currentMonthId, setCurrentMonthId] = useState('month-1');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const currentMonthData = history.find(m => m.id === currentMonthId);
  const habits = currentMonthData ? currentMonthData.habits : [];
  const monthName = currentMonthData ? currentMonthData.name : '';
  const availableShields = currentMonthData ? currentMonthData.shields : 0;

  const greeting = (() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  })();

  const calculateStreak = (progress, target) => {
    let maxStreak = 0;
    let currentStreak = 0;
    progress.forEach(val => {
      if (val >= target || val === 'shield') {
        currentStreak++;
        if (currentStreak > maxStreak) maxStreak = currentStreak;
      } else {
        currentStreak = 0;
      }
    });
    return maxStreak;
  };

  const calculateWeeklyProgress = () => {
    if (habits.length === 0) return 0;
    let totalPossible = habits.length * 7;
    let totalCompleted = 0;
    
    habits.forEach(habit => {
      for (let i = (currentWeek - 1) * 7; i < currentWeek * 7; i++) {
        if (habit.progress[i] >= habit.target || habit.progress[i] === 'shield') totalCompleted++;
      }
    });
    return Math.round((totalCompleted / totalPossible) * 100);
  };

  const checkDailyCompletion = (dayIndex, newHabits) => {
    const absoluteIndex = ((currentWeek - 1) * 7) + dayIndex;
    const isAllCompleted = newHabits.every(h => h.name.trim() === '' || h.progress[absoluteIndex] >= h.target || h.progress[absoluteIndex] === 'shield');
    
    if (isAllCompleted && newHabits.length > 0) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    }
  };

  const updateCurrentMonthData = (newHabits, newShields = availableShields) => {
    setHistory(history.map(month => 
      month.id === currentMonthId ? { ...month, habits: newHabits, shields: newShields } : month
    ));
  };

  const updateMonthName = (newName) => {
    setHistory(history.map(month => 
      month.id === currentMonthId ? { ...month, name: newName } : month
    ));
  };

  const toggleProgress = (habitId, dayIndex) => {
    const absoluteIndex = ((currentWeek - 1) * 7) + dayIndex;
    
    const updatedHabits = habits.map(h => {
      if (h.id === habitId) {
        const newProgress = [...h.progress];
        if (newProgress[absoluteIndex] === 'shield') {
           newProgress[absoluteIndex] = 0;
        } else if (newProgress[absoluteIndex] < h.target) {
          newProgress[absoluteIndex]++;
        } else {
          newProgress[absoluteIndex] = 0;
        }
        return { ...h, progress: newProgress };
      }
      return h;
    });

    updateCurrentMonthData(updatedHabits);
    
    const changedHabit = updatedHabits.find(h => h.id === habitId);
    if (changedHabit.progress[absoluteIndex] === changedHabit.target) {
        checkDailyCompletion(dayIndex, updatedHabits);
    }
  };

  const handleUseShield = (habitId) => {
    if (availableShields <= 0) return;

    let targetIndex = -1;
    const weekStart = (currentWeek - 1) * 7;
    const weekEnd = weekStart + 7;
    
    const habit = habits.find(h => h.id === habitId);
    
    for(let i = weekStart; i < weekEnd; i++) {
       if (habit.progress[i] < habit.target && habit.progress[i] !== 'shield') {
           targetIndex = i;
           break;
       }
    }

    if (targetIndex !== -1) {
       const updatedHabits = habits.map(h => {
          if (h.id === habitId) {
             const newProgress = [...h.progress];
             newProgress[targetIndex] = 'shield';
             return { ...h, progress: newProgress };
          }
          return h;
       });
       updateCurrentMonthData(updatedHabits, availableShields - 1);
       checkDailyCompletion(targetIndex - weekStart, updatedHabits);
    }
  };

  const updateHabitName = (id, newName) => {
    updateCurrentMonthData(habits.map(h => h.id === id ? { ...h, name: newName } : h));
  };

  const handleDraftChange = (habitId, text) => {
    setDraftNotes({ ...draftNotes, [habitId]: text });
  };

  const addHabitNote = (habitId) => {
    const text = draftNotes[habitId];
    if (!text || text.trim() === '') return;

    const newNote = {
      id: Date.now(),
      text: text.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };

    updateCurrentMonthData(habits.map(h => {
      if (h.id === habitId) {
        return { ...h, notes: [newNote, ...(h.notes || [])] };
      }
      return h;
    }));

    setDraftNotes({ ...draftNotes, [habitId]: '' });
  };

  const deleteHabitNote = (habitId, noteId) => {
    updateCurrentMonthData(habits.map(h => {
      if (h.id === habitId) {
        return { ...h, notes: h.notes.filter(n => n.id !== noteId) };
      }
      return h;
    }));
  };

  const toggleHabitSettings = (id) => {
    updateCurrentMonthData(habits.map(h => h.id === id ? { ...h, showSettings: !h.showSettings } : h));
  };

  const changeTarget = (id, increment) => {
    updateCurrentMonthData(habits.map(h => {
      if (h.id === id) {
        const newTarget = Math.max(1, Math.min(10, h.target + increment));
        return { ...h, target: newTarget };
      }
      return h;
    }));
  };

  const addEmptyHabitRow = () => {
    updateCurrentMonthData([...habits, { id: Date.now(), name: '', notes: [], showSettings: false, target: 1, progress: Array(28).fill(0) }]);
  };

  const deleteHabit = (id) => {
    updateCurrentMonthData(habits.filter(h => h.id !== id));
  };

  const startNewMonth = () => {
    const newMonthId = `month-${Date.now()}`;
    const newHabits = habits.map(h => ({
      ...h,
      progress: Array(28).fill(0),
      showSettings: false 
    }));

    const newMonth = {
      id: newMonthId,
      name: 'New Month',
      shields: 3, 
      habits: newHabits
    };

    setHistory([newMonth, ...history]); 
    setCurrentMonthId(newMonthId);
    setCurrentWeek(1);
    setShowHistoryMenu(false);
  };

  return {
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
  };
};
