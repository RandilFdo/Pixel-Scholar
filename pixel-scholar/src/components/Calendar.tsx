import React, { useState, memo } from 'react';
import { useApp } from '../context/AppContext';

interface CalendarProps {
  className?: string;
}

interface DayDetailModalProps {
  date: Date;
  tasks: any[];
  exams: any[];
  isOpen: boolean;
  onClose: () => void;
}

const DayDetailModal: React.FC<DayDetailModalProps> = ({ date, tasks, exams, isOpen, onClose }) => {
  const { state } = useApp();
  if (!isOpen) return null;

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'bg-red-100 border-red-300 text-red-700 dark:bg-red-900 dark:border-red-600 dark:text-red-300';
      case 'medium': return 'bg-yellow-100 border-yellow-300 text-yellow-700 dark:bg-yellow-900 dark:border-yellow-600 dark:text-yellow-300';
      case 'low': return 'bg-green-100 border-green-300 text-green-700 dark:bg-green-900 dark:border-green-600 dark:text-green-300';
      default: return 'bg-gray-100 border-gray-300 text-gray-700 dark:bg-gray-700 dark:border-gray-500 dark:text-gray-300';
    }
  };

  const getPriorityIcon = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const getPriorityLabel = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'HIGH';
      case 'medium': return 'MEDIUM';
      case 'low': return 'LOW';
      default: return 'NORMAL';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="pixel-card p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto bg-white dark:bg-gray-800" data-theme={state.theme}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl text-theme-primary">
            {date.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h3>
          <button
            onClick={onClose}
            className="pixel-border px-3 py-1 text-xs font-bold bg-red-200 text-red-700 hover:bg-red-300 dark:bg-red-800 dark:text-red-200 dark:hover:bg-red-700 transition-all"
          >
            ✕ CLOSE
          </button>
        </div>

        {/* Tasks Section */}
        {tasks.length > 0 && (
          <div className="mb-6">
            <h4 className="text-lg text-theme-primary mb-4 flex items-center">
              <span className="pixel-icon pixel-icon-tasks mr-2"></span>
              TASKS ({tasks.length})
            </h4>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`pixel-card p-4 ${
                    task.completed ? 'bg-green-50 opacity-75 dark:bg-green-900' : 'bg-white dark:bg-gray-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 pixel-border text-xs font-bold ${getPriorityColor(task.priority)}`}>
                          {getPriorityIcon(task.priority)} {getPriorityLabel(task.priority)}
                        </span>
                        {task.completed && (
                          <span className="px-2 py-1 pixel-border text-xs font-bold bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200">
                            ✓ COMPLETED
                          </span>
                        )}
                      </div>
                      <p className={`text-theme-primary ${task.completed ? 'line-through' : ''}`}>
                        {task.text}
                      </p>
                      {task.completed && (
                        <p className="text-sm text-green-600 font-semibold mt-1">
                          +10 XP, +5 💰
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Exams Section */}
        {exams.length > 0 && (
          <div className="mb-6">
            <h4 className="text-lg text-theme-primary mb-4 flex items-center">
              <span className="mr-2">📚</span>
              EXAMS ({exams.length})
            </h4>
            <div className="space-y-3">
              {exams.map((exam) => (
                <div key={exam.id} className="pixel-card p-4 bg-red-50 border-red-200 dark:bg-red-900 dark:border-red-600">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 pixel-border text-xs font-bold bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-200">
                      🔴 EXAM
                    </span>
                  </div>
                  <p className="text-theme-primary font-semibold">{exam.name}</p>
                  <p className="text-sm text-red-600 dark:text-red-300 mt-1">
                    Due: {new Date(exam.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {tasks.length === 0 && exams.length === 0 && (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📅</div>
            <h4 className="text-lg text-theme-primary mb-2">No tasks or exams</h4>
            <p className="text-theme-secondary">This day is free! Add some tasks or plan an exam.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Calendar: React.FC<CalendarProps> = ({ className = '' }) => {
  const { state } = useApp();
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showDayDetail, setShowDayDetail] = useState(false);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getWeekDays = (date: Date) => {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day;
    startOfWeek.setDate(diff);
    
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      weekDays.push(day);
    }
    return weekDays;
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const getTasksForDate = (date: Date) => {
    const dateStr = formatDate(date);
    return state.tasks.filter(task => task.dueDate === dateStr);
  };

  const getExamsForDate = (date: Date) => {
    const dateStr = formatDate(date);
    return state.exams.filter(exam => exam.date === dateStr);
  };

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setDate(newDate.getDate() + 7);
    }
    setCurrentDate(newDate);
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setShowDayDetail(true);
  };

  const handleCloseModal = () => {
    setShowDayDetail(false);
    setSelectedDate(null);
  };

  const days = viewMode === 'month' ? getDaysInMonth(currentDate) : getWeekDays(currentDate);
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className={`pixel-card p-6 ${className}`} data-theme={state.theme}>
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl text-theme-primary">CALENDAR 📅</h3>
        <div className="flex items-center gap-4">
          {/* View Toggle */}
          <div className="flex pixel-border">
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1 text-xs font-bold transition-all ${
                viewMode === 'month'
                  ? 'btn-theme-primary'
                  : 'btn-theme-secondary'
              }`}
            >
              MONTH
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 text-xs font-bold transition-all ${
                viewMode === 'week'
                  ? 'btn-theme-primary'
                  : 'btn-theme-secondary'
              }`}
            >
              WEEK
            </button>
          </div>
          
          {/* Navigation */}
          <div className="flex gap-2">
            <button
              onClick={() => viewMode === 'month' ? navigateMonth('prev') : navigateWeek('prev')}
              className="btn-theme-secondary px-3 py-1 text-xs font-bold"
            >
              ←
            </button>
            <button
              onClick={() => viewMode === 'month' ? navigateMonth('next') : navigateWeek('next')}
              className="btn-theme-secondary px-3 py-1 text-xs font-bold"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Title */}
      <div className="text-center mb-4">
        <h4 className="text-xl font-bold text-theme-primary">
          {viewMode === 'month' 
            ? `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`
            : `Week of ${days[0]?.toLocaleDateString()}`
          }
        </h4>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Day Headers */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="p-2 text-center pixel-label text-theme-secondary font-bold">
            {day}
          </div>
        ))}

        {/* Calendar Days */}
        {days.map((date, index) => {
          if (!date) {
            return <div key={index} className="h-20"></div>;
          }

          const tasks = getTasksForDate(date);
          const exams = getExamsForDate(date);
          const isCurrentDay = isToday(date);

          return (
            <div
              key={date.toISOString()}
              onClick={() => handleDayClick(date)}
              className={`min-h-20 p-1 cursor-pointer transition-colors ${
                isCurrentDay ? 'calendar-cell-today' : 'calendar-cell'
              }`}
            >
              {/* Date Number */}
              <div className={`text-sm font-bold mb-1 ${
                isCurrentDay ? 'text-black' : 'text-theme-primary'
              }`}>
                {date.getDate()}
              </div>

              {/* Tasks */}
              <div className="space-y-1">
                {tasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className={`text-xs p-1 rounded task-item ${
                      task.completed ? 'task-item-completed' : ''
                    }`}
                    title={task.text}
                  >
                    <div className={`w-2 h-2 rounded-full inline-block mr-1 ${getPriorityColor(task.priority)}`}></div>
                    <span className="text-xs truncate">{task.text}</span>
                  </div>
                ))}
                
                {/* Exams */}
                {exams.slice(0, 2).map((exam) => (
                  <div
                    key={exam.id}
                    className="text-xs p-1 rounded exam-item"
                    title={exam.name}
                  >
                    <div className="w-2 h-2 rounded-full inline-block mr-1 bg-red-500"></div>
                    <span className="text-xs truncate">{exam.name}</span>
                  </div>
                ))}

                {/* More indicator */}
                {(tasks.length > 3 || exams.length > 2) && (
                  <div className="text-xs text-theme-secondary text-center">
                    +{Math.max(0, tasks.length - 3) + Math.max(0, exams.length - 2)} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span className="text-theme-secondary">High Priority</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span className="text-theme-secondary">Medium Priority</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-theme-secondary">Low Priority</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span className="text-theme-secondary">Exams</span>
        </div>
      </div>

      {/* Day Detail Modal */}
      {selectedDate && (
        <DayDetailModal
          date={selectedDate}
          tasks={getTasksForDate(selectedDate)}
          exams={getExamsForDate(selectedDate)}
          isOpen={showDayDetail}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default memo(Calendar);
