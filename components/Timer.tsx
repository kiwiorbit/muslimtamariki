import React, { useState, useEffect } from 'react';

const TOTAL_SECONDS = 3600; // 1 hour

export const Timer: React.FC = () => {
    const [time, setTime] = useState(TOTAL_SECONDS);
    const [isActive, setIsActive] = useState(false);
    
    useEffect(() => {
        let interval: number | null = null;
        if (isActive && time > 0) {
            interval = window.setInterval(() => {
                setTime(prevTime => prevTime - 1);
            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, time]);

    const toggleTimer = () => {
        if (time > 0) {
            setIsActive(!isActive);
        }
    };
    
    const resetTimer = () => {
        setIsActive(false);
        setTime(TOTAL_SECONDS);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    const isComplete = time === 0;

    let buttonClass = 'bg-blue-500 hover:bg-blue-600';
    if (isComplete) {
        buttonClass = 'bg-green-500 animate-pulse-green';
    } else if (isActive) {
        buttonClass = 'bg-orange-500 hover:bg-orange-600';
    }

    return (
        <div className="fixed bottom-6 right-6 flex flex-col items-center space-y-2">
            <span className="text-sm font-semibold text-gray-700 bg-white/70 backdrop-blur-sm px-3 py-1 rounded-full shadow">Screen Time</span>
            <div className="flex items-center space-x-2">
                 <button
                    onClick={toggleTimer}
                    disabled={isComplete}
                    className={`w-28 h-16 rounded-full text-white font-bold text-lg shadow-xl flex items-center justify-center transition-colors duration-300 ${buttonClass}`}
                >
                    {isComplete ? (
                        <i className="fa-solid fa-check text-2xl"></i>
                    ) : (
                        <>
                            <span className="mr-2">{formatTime(time)}</span>
                            {isActive ? <i className="fa-solid fa-pause"></i> : <i className="fa-solid fa-play"></i>}
                        </>
                    )}
                </button>
                {(isActive || isComplete || time !== TOTAL_SECONDS) && (
                     <button 
                        onClick={resetTimer} 
                        className="w-12 h-12 rounded-full bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold shadow-xl flex items-center justify-center transition-colors duration-300"
                        aria-label="Reset Timer"
                     >
                        <i className="fa-solid fa-redo"></i>
                     </button>
                )}
            </div>
        </div>
    );
};