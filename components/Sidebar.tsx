import React from 'react';
import { DaySelectorVertical } from './DaySelectorVertical';
import { Footer } from './Footer';

interface SidebarProps {
  selectedDay: number;
  onDayChange: (day: number) => void;
  completedDays: Set<number>;
}

export const Sidebar: React.FC<SidebarProps> = ({ selectedDay, onDayChange, completedDays }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-200 shadow-md">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-blue-500">Kiwi Tamariki Planner</h2>
      </div>
      <nav className="flex-1 overflow-y-auto custom-scrollbar">
        <DaySelectorVertical 
          selectedDay={selectedDay}
          onDayChange={onDayChange}
          completedDays={completedDays}
        />
      </nav>
      <div className="px-4 py-3 border-t border-gray-200">
        <button
          onClick={handlePrint}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold text-gray-600 bg-gray-100 hover:bg-blue-100 hover:text-blue-700 transition-all duration-200 ease-in-out"
        >
          <i className="fa-solid fa-print"></i>
          <span>Print & Download Plan</span>
        </button>
      </div>
      <footer className="px-6 py-4 border-t border-gray-200 text-gray-500">
        <Footer />
      </footer>
    </aside>
  );
};