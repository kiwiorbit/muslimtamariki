import React from 'react';
import { RoutineDay, Activity, Color } from '../types';

interface PrintablePlanProps {
  routine: RoutineDay[];
  habits: Activity[];
}

const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const iconColorClasses: Record<Color, string> = {
  sky: 'text-sky-600',
  lime: 'text-lime-600',
  rose: 'text-rose-600',
  amber: 'text-amber-600',
  violet: 'text-violet-600',
  teal: 'text-teal-600',
  orange: 'text-orange-600',
  cyan: 'text-cyan-600',
};


export const PrintablePlan: React.FC<PrintablePlanProps> = ({ routine, habits }) => {
  return (
    <div className="p-4 bg-white text-black">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold text-blue-800">Bismillah! My Kiwi Tamariki Planner</h1>
        <p className="text-lg text-gray-700">A 30-Day Overview for our Little Muslim Kiwi Tamariki</p>
      </header>

      <div className="grid grid-cols-3 gap-4">
        {routine.map(dayPlan => (
          <div key={dayPlan.day} className="border-2 border-gray-300 rounded-lg p-3 break-inside-avoid">
            <div className="mb-2 pb-2 border-b-2 border-blue-200">
              <h2 className="text-lg font-bold text-blue-700">
                Day {dayPlan.day} <span className="font-normal text-gray-600">- {dayNames[(dayPlan.day - 1) % 7]}</span>
              </h2>
              <h3 className="text-sm font-semibold text-amber-700 italic">"{dayPlan.theme}"</h3>
            </div>
            
            <div className="space-y-2">
              {/* Unique Activities */}
              {dayPlan.activities.map(activity => (
                <div key={activity.title}>
                  <h4 className={`flex items-center gap-2 font-semibold text-gray-800 text-sm ${iconColorClasses[activity.color]}`}>
                    <i className={`${activity.icon} fa-fw w-4 text-center`}></i>
                    <span>{activity.title}</span>
                  </h4>
                  <ul className="list-disc list-inside text-xs text-gray-600 pl-6">
                    {activity.items.map((item, index) => <li key={index}>{item}</li>)}
                  </ul>
                </div>
              ))}
              
              {/* Daily Habits */}
              <div className="pt-2 border-t border-dashed border-gray-300 mt-2 space-y-2">
                 {habits.map(habit => (
                    <div key={habit.title}>
                        <h4 className={`flex items-center gap-2 font-semibold text-gray-800 text-sm ${iconColorClasses[habit.color]}`}>
                           <i className={`${habit.icon} fa-fw w-4 text-center`}></i>
                           <span>{habit.title}</span>
                        </h4>
                        <ul className="list-disc list-inside text-xs text-gray-600 pl-6">
                            {habit.items.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </div>
                 ))}
              </div>
            </div>
          </div>
        ))}
      </div>
       <footer className="text-center mt-6 pt-4 border-t border-gray-300 text-xs text-gray-500">
          <p className="font-semibold">Kiwi Orbit</p>
          <p><a href="https://kiwiorbit.vercel.app/" className="text-blue-600 hover:underline">kiwiorbit.vercel.app</a> | +64 2232 59094</p>
          <p className="mt-1">&copy; 2025</p>
      </footer>
    </div>
  );
};