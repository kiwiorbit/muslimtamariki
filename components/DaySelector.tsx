import React, { useRef, useEffect, useState } from 'react';

interface DaySelectorProps {
  selectedDay: number;
  onDayChange: (day: number) => void;
  completedDays: Set<number>;
}

export const DaySelector: React.FC<DaySelectorProps> = ({ selectedDay, onDayChange, completedDays }) => {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (el) {
      const totalScrollableWidth = el.scrollWidth - el.clientWidth;
      if (totalScrollableWidth > 0) {
        const progress = (el.scrollLeft / totalScrollableWidth) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const activeButton = container.children[selectedDay - 1] as HTMLElement;
      if (activeButton) {
        const containerRect = container.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();
        
        const scrollLeft = container.scrollLeft + buttonRect.left - containerRect.left - (containerRect.width / 2) + (buttonRect.width / 2);
        
        container.scrollTo({
          left: scrollLeft,
          behavior: 'smooth'
        });
      }
    }
  }, [selectedDay]);

  return (
    <div className="relative">
      <div className="w-full h-1.5 bg-blue-100 rounded-full mb-4 overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="no-scrollbar flex items-center space-x-3 overflow-x-auto pb-4 -mx-4 px-4"
      >
        {days.map(day => {
          const isCompleted = completedDays.has(day);
          const isSelected = selectedDay === day;
          const dayName = dayNames[(day - 1) % 7];

          let buttonClass = 'bg-white text-blue-500 hover:bg-blue-100 hover:scale-105 shadow-md';
          if (isSelected) {
            buttonClass = 'bg-blue-500 text-white shadow-lg transform scale-110';
          } else if (isCompleted) {
            buttonClass = 'bg-green-500 text-white shadow-md hover:bg-green-600';
          }

          return (
            <button
              key={day}
              onClick={() => onDayChange(day)}
              className={`
                flex-shrink-0 w-16 h-16 rounded-full font-semibold transition-all duration-300 ease-in-out
                flex flex-col items-center justify-center
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400
                ${buttonClass}
              `}
            >
              {isCompleted && !isSelected ? (
                <i className="fa-solid fa-moon text-2xl"></i>
              ) : (
                <>
                  <span className="text-xl font-bold leading-none">{day}</span>
                  <span className="text-xs uppercase tracking-wider">{dayName}</span>
                </>
              )}
            </button>
          )
        })}
      </div>
    </div>
  );
};