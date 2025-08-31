import React, { useRef, useEffect } from 'react';

interface DaySelectorVerticalProps {
  selectedDay: number;
  onDayChange: (day: number) => void;
  completedDays: Set<number>;
}

export const DaySelectorVertical: React.FC<DaySelectorVerticalProps> = ({ selectedDay, onDayChange, completedDays }) => {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const activeItemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Scroll the active day into view
    activeItemRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, [selectedDay]);

  return (
    <div className="p-4 space-y-2">
      {days.map(day => {
        const isCompleted = completedDays.has(day);
        const isSelected = selectedDay === day;
        const dayName = dayNames[(day - 1) % 7];

        let buttonClass = 'bg-transparent text-gray-600 hover:bg-yellow-100 hover:text-yellow-800';
        if (isSelected) {
          buttonClass = 'bg-blue-500 text-white shadow-md';
        } else if (isCompleted) {
          buttonClass = 'bg-green-100 text-green-800 hover:bg-green-200';
        }

        return (
          <button
            key={day}
            ref={isSelected ? activeItemRef : null}
            onClick={() => onDayChange(day)}
            className={`
              w-full flex items-center justify-between p-3 rounded-lg font-semibold transition-all duration-200 ease-in-out text-left
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400
              ${buttonClass}
            `}
          >
            <div className="flex items-center space-x-3">
              {isCompleted && !isSelected ? (
                 <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-200">
                    <i className="fa-solid fa-moon text-green-700 text-sm"></i>
                 </span>
              ) : (
                <span className={`flex items-center justify-center w-6 h-6 rounded-full font-bold text-sm ${isSelected ? 'bg-blue-400' : 'bg-gray-200'}`}>
                    {day}
                </span>
              )}
              <span>Day {day}</span>
            </div>
            <span className="text-xs uppercase tracking-wider">{dayName}</span>
          </button>
        )
      })}
    </div>
  );
};
