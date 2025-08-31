import React from 'react';

interface HeaderProps {
  completedDaysCount: number;
}

export const Header: React.FC<HeaderProps> = ({ completedDaysCount }) => {
  const progressPercentage = Math.round((completedDaysCount / 30) * 100);

  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-500 tracking-tight">
        Bismillah! My Kiwi Tamariki Planner
      </h1>
      <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
        A blessed routine for our little Muslim Kiwi Tamariki to learn, play, and grow every day.
      </p>

      <div className="mt-8 max-w-xl mx-auto">
        <div className="flex justify-between mb-1">
            <span className="text-base font-medium text-blue-700">My 30-Day Barakah Journey</span>
            <span className="text-sm font-medium text-blue-700">{progressPercentage}% Complete</span>
        </div>
        <div className="w-full bg-blue-200 rounded-full h-4 border-2 border-white shadow-inner">
            <div 
              className="bg-yellow-400 h-full rounded-full transition-all duration-500" 
              style={{width: `${progressPercentage}%`}}
            ></div>
        </div>
      </div>
    </header>
  );
};