import React from 'react';

export const Confetti: React.FC = () => {
    const confettiPieces = Array.from({ length: 50 }).map((_, i) => {
        const style = {
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
            backgroundColor: ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'][Math.floor(Math.random() * 16)],
        };
        const size = Math.random() * 10 + 5;
        return (
            <div
                key={i}
                className="confetti absolute top-0 w-2 h-4 rounded-full"
                style={{ ...style, width: `${size}px`, height: `${size * 1.5}px` }}
            />
        );
    });

    return (
        <div className="celebration-overlay fixed inset-0 w-full h-full flex items-center justify-center pointer-events-none z-50">
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                {confettiPieces}
            </div>
            <h2 className="celebration-message text-5xl md:text-7xl font-bold text-white text-center drop-shadow-lg p-4 bg-yellow-500/80 rounded-2xl">
                Day Complete!
            </h2>
        </div>
    );
};
