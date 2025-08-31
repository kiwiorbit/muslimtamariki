import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { DaySelector } from './components/DaySelector';
import { Sidebar } from './components/Sidebar';
import { DailyRoutine } from './components/DailyRoutine';
import { Confetti } from './components/Confetti';
import { Timer } from './components/Timer';
import { Footer } from './components/Footer';
import { PrintablePlan } from './components/PrintablePlan';
import { routinePlan, dailyHabits } from './data/routineData';

const CHECKED_ITEMS_STORAGE_KEY = 'muslimKidsRoutineCheckedItems';

const getTaskKeysForDay = (day: number) => {
  const keys: string[] = [];
  const routine = routinePlan.find(r => r.day === day);

  // Add keys from the unique daily activities
  if (routine) {
    routine.activities.forEach(activity => {
      activity.items.forEach((_, i) => keys.push(`day-${day}-${activity.title}-${i}`));
    });
  }
  // Add keys from the recurring daily habits
  dailyHabits.forEach(habit => {
    habit.items.forEach((_, i) => keys.push(`day-${day}-${habit.title}-${i}`));
  });

  return keys;
};

const App: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>(() => {
    try {
      const storedItems = window.localStorage.getItem(CHECKED_ITEMS_STORAGE_KEY);
      return storedItems ? JSON.parse(storedItems) : {};
    } catch (error) {
      console.error("Error reading from localStorage", error);
      return {};
    }
  });
  
  const completedDays = useMemo(() => {
    const completed = new Set<number>();
    for (let day = 1; day <= 30; day++) {
      const tasks = getTaskKeysForDay(day);
      if (tasks.length > 0 && tasks.every(task => checkedItems[task])) {
        completed.add(day);
      }
    }
    return completed;
  }, [checkedItems]);

  const prevCompletedDaysRef = useRef<Set<number>>(completedDays);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKED_ITEMS_STORAGE_KEY, JSON.stringify(checkedItems));

      const prevCompletedDays = prevCompletedDaysRef.current;
      if (completedDays.has(selectedDay) && !prevCompletedDays.has(selectedDay)) {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 4000);
      }
      prevCompletedDaysRef.current = completedDays;

    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [checkedItems, completedDays, selectedDay]);

  const handleCheckItem = (itemKey: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemKey]: !prev[itemKey],
    }));
  };

  const currentRoutine = useMemo(() => {
    return routinePlan.find(plan => plan.day === selectedDay);
  }, [selectedDay]);

  return (
    <>
      <div className="no-print flex h-screen bg-yellow-50 text-gray-800 antialiased">
        {showConfetti && <Confetti />}
        
        <Sidebar 
          selectedDay={selectedDay}
          onDayChange={setSelectedDay}
          completedDays={completedDays}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Header completedDaysCount={completedDays.size} />
              
              <div className="lg:hidden mt-8">
                <DaySelector 
                  selectedDay={selectedDay} 
                  onDayChange={setSelectedDay} 
                  completedDays={completedDays} 
                />
              </div>
              
              <main className="mt-8">
                {currentRoutine ? (
                  <DailyRoutine 
                    plan={currentRoutine} 
                    dailyHabits={dailyHabits}
                    checkedItems={checkedItems} 
                    onCheckItem={handleCheckItem} 
                  />
                ) : (
                  <div className="text-center py-16 bg-white rounded-lg shadow-md">
                    <p className="text-xl text-gray-500">Please select a day to see the plan.</p>
                  </div>
                )}
              </main>
              
              <footer className="lg:hidden text-center mt-12 py-4 text-yellow-600">
                <Footer />
              </footer>
            </div>
          </div>
        </div>

        <Timer />
      </div>
      <div className="print-only hidden">
        <PrintablePlan routine={routinePlan} habits={dailyHabits} />
      </div>
    </>
  );
};

export default App;