import React, { memo, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { useBackground } from '../hooks/useBackground';
import Calendar from '../components/Calendar';

const Home: React.FC = () => {
  const { state } = useApp();
  const { backgroundClass, backgroundStyle } = useBackground();

  const welcomeMessage = useMemo(() => {
    return state.username ? `HI, ${state.username.toUpperCase()}! 🎓` : 'WELCOME TO PIXEL SCHOLAR! 🎓';
  }, [state.username]);

  const getLevel = (xp: number) => {
    return Math.floor(xp / 100) + 1;
  };

  const getXPForNextLevel = (xp: number) => {
    const currentLevel = getLevel(xp);
    return currentLevel * 100;
  };

  const getXPProgress = (xp: number) => {
    const currentLevel = getLevel(xp);
    const xpForCurrentLevel = (currentLevel - 1) * 100;
    const xpForNextLevel = currentLevel * 100;
    const progress = ((xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;
    return Math.min(progress, 100);
  };

  const level = getLevel(state.xp);
  const xpForNextLevel = getXPForNextLevel(state.xp);
  const xpProgress = getXPProgress(state.xp);
  const completedTasks = state.tasks.filter(task => task.completed).length;
  const pendingTasks = state.tasks.filter(task => !task.completed).length;

  return (
    <div 
      className={`pt-20 px-4 py-8 ${backgroundClass} min-h-screen`} 
      data-theme={state.theme}
      style={backgroundStyle}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl pixel-text-gradient mb-6">
            {welcomeMessage}
          </h1>
          <p className="text-xl text-theme-secondary max-w-2xl mx-auto">
            Your personal study companion to help you stay organized and motivated
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* XP and Level Card */}
          <div className="pixel-card p-8">
            <h3 className="text-lg text-theme-primary mb-6 flex items-center">
              <span className="pixel-icon pixel-icon-xp mr-2"></span>
              YOUR PROGRESS
            </h3>
            <div className="text-center">
              <div className="text-3xl pixel-text-gradient mb-3">
                LEVEL {level}
              </div>
              <div className="text-sm text-theme-secondary mb-6">
                {state.xp} / {xpForNextLevel} XP
              </div>
              <div className="progress-bar-pixel mb-3" style={{ '--progress': `${xpProgress}%` } as React.CSSProperties}>
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-cyan-400 transition-all duration-500"
                  style={{ width: `${xpProgress}%` }}
                ></div>
              </div>
              <div className="pixel-label font-medium text-theme-secondary">
                {Math.round(xpProgress)}% TO NEXT LEVEL
              </div>
            </div>
          </div>

          {/* Coins Card */}
          <div className="pixel-card p-8">
            <h3 className="text-lg text-theme-primary mb-6 flex items-center">
              <span className="pixel-icon pixel-icon-coins mr-2"></span>
              COINS EARNED
            </h3>
            <div className="text-center">
              <div className="text-3xl text-yellow-600 mb-3 flex items-center justify-center">
                <span className="pixel-icon pixel-icon-coins-large mr-2"></span>
                {state.coins}
              </div>
              <div className="text-sm text-theme-secondary">
                Keep completing tasks to earn more!
              </div>
            </div>
          </div>

          {/* Streak Card */}
          <div className="pixel-card p-8">
            <h3 className="text-lg text-theme-primary mb-6 flex items-center">
              <span className="pixel-icon pixel-icon-streak mr-2"></span>
              STUDY STREAK
            </h3>
            <div className="text-center">
              <div className="text-3xl text-orange-600 mb-3 flex items-center justify-center">
                <span className="pixel-icon pixel-icon-streak-large mr-2"></span>
                {state.streak}
              </div>
              <div className="text-sm text-theme-secondary">
                {state.streak === 0 ? 'Start your streak today!' : 'days in a row!'}
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Section */}
        <div className="mb-8">
          <Calendar />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Tasks Overview */}
          <div className="pixel-card p-8">
            <h3 className="text-lg text-theme-primary mb-6 flex items-center">
              <span className="pixel-icon pixel-icon-tasks mr-2"></span>
              TASKS OVERVIEW
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 pixel-border bg-green-100">
                <span className="pixel-label text-green-600 flex items-center">
                  <span className="pixel-icon pixel-icon-tasks mr-1"></span>
                  COMPLETED
                </span>
                <span className="pixel-label font-bold text-green-600 text-lg">{completedTasks}</span>
              </div>
              <div className="flex justify-between items-center p-3 pixel-border bg-orange-100">
                <span className="pixel-label text-orange-600 flex items-center">
                  <span className="pixel-icon pixel-icon-timer mr-1"></span>
                  PENDING
                </span>
                <span className="pixel-label font-bold text-orange-600 text-lg">{pendingTasks}</span>
              </div>
              <div className="flex justify-between items-center p-3 pixel-border bg-gray-100">
                <span className="pixel-label text-theme-secondary flex items-center">
                  <span className="pixel-icon pixel-icon-xp mr-1"></span>
                  TOTAL
                </span>
                <span className="pixel-label font-bold text-theme-primary text-lg">{state.tasks.length}</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="pixel-card p-8">
            <h3 className="text-lg text-theme-primary mb-6 flex items-center">
              <span className="mr-2">📊</span>
              QUICK STATS
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 pixel-border bg-blue-100">
                <span className="pixel-label text-blue-700">📚 EXAMS PLANNED</span>
                <span className="pixel-label font-bold text-blue-600 text-lg">{state.exams.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 pixel-border bg-purple-100">
                <span className="pixel-label text-purple-700">📝 NOTES CREATED</span>
                <span className="pixel-label font-bold text-purple-600 text-lg">{state.notes.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 pixel-border bg-cyan-100">
                <span className="pixel-label text-cyan-700">🎯 COMPLETION RATE</span>
                <span className="pixel-label font-bold text-cyan-600 text-lg">
                  {state.tasks.length > 0 
                    ? Math.round((completedTasks / state.tasks.length) * 100) 
                    : 0}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Home);
