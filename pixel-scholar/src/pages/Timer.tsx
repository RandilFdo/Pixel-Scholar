import React, { useState, useEffect, useRef, memo } from 'react';
import { useApp } from '../context/AppContext';
import { useBackground } from '../hooks/useBackground';

const Timer: React.FC = () => {
  const { state } = useApp();
  const { backgroundClass, backgroundStyle } = useBackground();
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const workTime = 25 * 60; // 25 minutes
  const breakTime = 5 * 60; // 5 minutes

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) {
      if (!isBreak) {
        // Work session completed, start break
        setIsBreak(true);
        setTimeLeft(breakTime);
        setSessionCount(prev => prev + 1);
      } else {
        // Break completed, start work session
        setIsBreak(false);
        setTimeLeft(workTime);
      }
      setIsRunning(false);
    }
  }, [timeLeft, isBreak, breakTime, workTime]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(workTime);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    const totalTime = isBreak ? breakTime : workTime;
    return ((totalTime - timeLeft) / totalTime) * 100;
  };

  return (
    <div 
      className={`pt-20 px-4 py-8 ${backgroundClass} min-h-screen`} 
      data-theme={state.theme}
      style={backgroundStyle}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl pixel-text-gradient mb-6">POMODORO TIMER ⏰</h1>
          <p className="text-xl text-theme-secondary max-w-2xl mx-auto">
            Focus for 25 minutes, then take a 5-minute break
          </p>
        </div>

        {/* Timer Display */}
        <div className="pixel-card p-8 mb-8">
          <div className="text-center">
            <div className={`text-6xl font-bold mb-6 ${isBreak ? 'text-green-600' : 'text-indigo-600'}`}>
              {formatTime(timeLeft)}
            </div>
            
            <div className="mb-8">
              <div className="text-2xl text-theme-secondary mb-2">
                {isBreak ? 'BREAK TIME! 🎉' : 'FOCUS TIME! 🎯'}
              </div>
              <div className="pixel-label text-theme-secondary">
                SESSION {sessionCount + 1} • {isBreak ? 'Take a well-deserved break' : 'Stay focused and productive'}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="progress-bar-pixel mb-8">
              <div
                className={`h-full transition-all duration-1000 ${
                  isBreak ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-gradient-to-r from-indigo-400 to-indigo-600'
                }`}
                style={{ width: `${getProgress()}%` }}
              ></div>
            </div>

            {/* Control Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              {!isRunning ? (
                <button
                  onClick={startTimer}
                  className="btn-pixel-primary px-8 py-3"
                >
                  {timeLeft === workTime || timeLeft === breakTime ? 'START' : 'RESUME'}
                </button>
              ) : (
                <button
                  onClick={pauseTimer}
                  className="btn-pixel-secondary px-8 py-3"
                >
                  PAUSE
                </button>
              )}
              <button
                onClick={resetTimer}
                className="px-8 py-3 bg-gray-600 text-white pixel-border hover:bg-gray-700 transition-colors font-bold"
              >
                RESET
              </button>
            </div>
          </div>
        </div>

        {/* Session Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="pixel-card p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">{sessionCount}</div>
            <div className="pixel-label text-theme-secondary">SESSIONS COMPLETED</div>
          </div>
          <div className="pixel-card p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {Math.floor(sessionCount * 25 / 60)}h {sessionCount * 25 % 60}m
            </div>
            <div className="pixel-label text-theme-secondary">TOTAL FOCUS TIME</div>
          </div>
          <div className="pixel-card p-6 text-center sm:col-span-2 lg:col-span-1">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {Math.floor(sessionCount * 5 / 60)}h {sessionCount * 5 % 60}m
            </div>
            <div className="pixel-label text-theme-secondary">TOTAL BREAK TIME</div>
          </div>
        </div>

        {/* Pomodoro Tips */}
        <div className="pixel-card p-6 bg-blue-50">
          <h3 className="text-lg text-blue-900 mb-4">💡 POMODORO TIPS</h3>
          <ul className="text-blue-800 space-y-3 text-sm">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Choose a task and commit to working on it for the full 25 minutes</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Eliminate distractions: close unnecessary tabs and put your phone away</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>During breaks, step away from your desk and rest your eyes</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>After 4 pomodoros, take a longer break (15-30 minutes)</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Use the break time to hydrate, stretch, or take a short walk</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default memo(Timer);
