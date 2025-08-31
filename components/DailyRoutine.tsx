import React from 'react';
import { RoutineDay, Activity } from '../types';
import { PlanCard } from './ui/PlanCard';

interface DailyRoutineProps {
  plan: RoutineDay;
  dailyHabits: Activity[];
  checkedItems: { [key: string]: boolean };
  onCheckItem: (key: string) => void;
}

export const DailyRoutine: React.FC<DailyRoutineProps> = ({ plan, dailyHabits, checkedItems, onCheckItem }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-yellow-200">
        <div className="flex items-center justify-center gap-3 text-amber-600">
            <i className="fa-solid fa-star fa-fw text-2xl"></i>
            <h2 className="text-2xl font-bold text-center">Today's Adventure: <span className="text-amber-700">{plan.theme}</span></h2>
            <i className="fa-solid fa-star fa-fw text-2xl"></i>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main activities column */}
        <div className="lg:col-span-2 space-y-6">
          {plan.activities.map((activity) => (
            <PlanCard 
              key={activity.title}
              title={activity.title} 
              items={activity.items} 
              icon={<i className={`${activity.icon} fa-fw text-xl`}></i>} 
              color={activity.color} 
              day={plan.day} 
              checkedItems={checkedItems} 
              onCheckItem={onCheckItem} 
            />
          ))}
        </div>

        {/* Daily habits column */}
        <div className="space-y-6 lg:border-l-2 lg:border-dashed lg:border-blue-200 lg:pl-8">
            <h3 className="sticky top-4 lg:top-8 z-10 p-4 bg-yellow-50/80 backdrop-blur-sm rounded-xl shadow-lg text-2xl font-bold text-center text-blue-500 transition-all">
              All Day Habits
            </h3>
            {dailyHabits.map((habit) => (
                <PlanCard
                    key={habit.title}
                    title={habit.title}
                    items={habit.items}
                    icon={<i className={`${habit.icon} fa-fw text-xl`}></i>}
                    color={habit.color}
                    day={plan.day}
                    checkedItems={checkedItems}
                    onCheckItem={onCheckItem}
                />
            ))}
        </div>
      </div>
    </div>
  );
};
