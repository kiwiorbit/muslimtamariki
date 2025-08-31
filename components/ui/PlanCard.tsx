import React, { ReactNode } from 'react';

type Color = 'sky' | 'lime' | 'rose' | 'amber' | 'violet' | 'teal' | 'orange' | 'cyan';

interface PlanCardProps {
  title: string;
  items: string[];
  icon: ReactNode;
  color: Color;
  day: number;
  checkedItems: { [key: string]: boolean };
  onCheckItem: (key: string) => void;
}

const colorClasses: Record<Color, { bg: string; text: string; border: string }> = {
  sky: { bg: 'bg-sky-100', text: 'text-sky-800', border: 'border-sky-200' },
  lime: { bg: 'bg-lime-100', text: 'text-lime-800', border: 'border-lime-200' },
  rose: { bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-200' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200' },
  violet: { bg: 'bg-violet-100', text: 'text-violet-800', border: 'border-violet-200' },
  teal: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
  cyan: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-200' },
};

export const PlanCard: React.FC<PlanCardProps> = ({ title, items, icon, color, day, checkedItems, onCheckItem }) => {
  const { bg, text, border } = colorClasses[color] || colorClasses.sky;

  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden border-2 ${border} transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl`}>
      <div className={`p-4 flex items-center space-x-3 ${bg} ${text}`}>
        {icon}
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <ul className={`p-5 text-gray-700 space-y-3`}>
        {items.map((item, index) => {
          const itemKey = `day-${day}-${title}-${index}`; // Use title for a more robust key
          const isChecked = !!checkedItems[itemKey];
          
          return (
            <li 
              key={itemKey} 
              className="flex items-start space-x-3 cursor-pointer group"
              onClick={() => onCheckItem(itemKey)}
              role="checkbox"
              aria-checked={isChecked}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  onCheckItem(itemKey);
                }
              }}
            >
              <span className={`mt-1 text-xl ${text}`}>
                {isChecked ? <i className="fa-solid fa-check-circle text-green-500"></i> : <i className="fa-regular fa-circle group-hover:text-current transition-colors"></i>}
              </span>
              <span className={`transition-all text-lg ${isChecked ? 'line-through text-gray-400' : ''}`}>
                {item}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};