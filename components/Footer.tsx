import React from 'react';

export const Footer: React.FC = () => {
    return (
        <div className="text-sm">
          <p>&copy; 2025 by <a href="https://kiwiorbit.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline text-blue-500">Kiwi Orbit</a>.</p>
           <p>
            <a href="tel:+64223259094" className="hover:underline">+64 2232 59094</a>
          </p>
        </div>
    );
};
