import React, { useState, memo } from 'react';
import { useApp } from '../context/AppContext';
import { useBackground } from '../hooks/useBackground';

const Tasks: React.FC = () => {
  const { state, dispatch } = useApp();
  const { backgroundClass, backgroundStyle } = useBackground();
  const [newTask, setNewTask] = useState('');
  const [taskPriority, setTaskPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [taskDueDate, setTaskDueDate] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.trim()) {
      const task = {
        id: Date.now().toString(),
        text: newTask.trim(),
        completed: false,
        createdAt: new Date(),
        priority: taskPriority,
        dueDate: taskDueDate || undefined,
      };
      dispatch({ type: 'ADD_TASK', payload: task });
      setNewTask('');
      setTaskPriority('medium');
      setTaskDueDate('');
    }
  };

  const handleToggleTask = (id: string) => {
    const task = state.tasks.find(t => t.id === id);
    if (task && !task.completed) {
      dispatch({ type: 'COMPLETE_TASK', payload: id });
    } else {
      dispatch({ type: 'TOGGLE_TASK', payload: id });
    }
  };

  const handleDeleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const completedTasks = state.tasks.filter(task => task.completed);
  const pendingTasks = state.tasks.filter(task => !task.completed);

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100 border-red-300';
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      case 'low': return 'text-green-600 bg-green-100 border-green-300';
      default: return 'text-gray-600 bg-gray-100 border-gray-300';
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
    <div 
      className={`pt-20 px-4 py-8 ${backgroundClass} min-h-screen`} 
      data-theme={state.theme}
      style={backgroundStyle}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl pixel-text-gradient mb-6">
            TASKS 📝
          </h1>
          <p className="text-xl text-theme-secondary max-w-2xl mx-auto">
            Stay organized and earn XP by completing your tasks!
          </p>
        </div>

        {/* Add Task Form */}
        <div className="pixel-card p-8 mb-8">
          <form onSubmit={handleAddTask} className="space-y-4">
            <div className="flex gap-4">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a new task..."
                className="input-pixel flex-1"
              />
              <button
                type="submit"
                className="btn-pixel-primary px-8"
              >
                ADD TASK
              </button>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <span className="pixel-label text-theme-secondary">Priority:</span>
                <div className="flex gap-2">
                  {(['high', 'medium', 'low'] as const).map((priority) => (
                    <button
                      key={priority}
                      type="button"
                      onClick={() => setTaskPriority(priority)}
                      className={`px-3 py-1 pixel-border text-xs font-bold transition-all ${
                        taskPriority === priority
                          ? getPriorityColor(priority)
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {getPriorityIcon(priority)} {getPriorityLabel(priority)}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="pixel-label text-theme-secondary">Due Date:</span>
                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="input-pixel text-sm"
                />
              </div>
            </div>
          </form>
        </div>

        {/* Task Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="pixel-card p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">{state.tasks.length}</div>
            <div className="pixel-label text-theme-secondary font-medium">TOTAL TASKS</div>
          </div>
          <div className="pixel-card p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{completedTasks.length}</div>
            <div className="pixel-label text-theme-secondary font-medium">COMPLETED</div>
          </div>
          <div className="pixel-card p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">{pendingTasks.length}</div>
            <div className="pixel-label text-theme-secondary font-medium">PENDING</div>
          </div>
        </div>

        {/* Pending Tasks */}
        {pendingTasks.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl text-gray-900 mb-4">PENDING TASKS</h2>
            <div className="space-y-3">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="pixel-card p-4 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleToggleTask(task.id)}
                      className="w-6 h-6 pixel-border bg-gray-200 hover:bg-green-200 transition-colors"
                    >
                      {task.completed && <span className="text-green-600">✓</span>}
                    </button>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 pixel-border text-xs font-bold ${getPriorityColor(task.priority)}`}>
                        {getPriorityIcon(task.priority)} {getPriorityLabel(task.priority)}
                      </span>
                      <span className="text-theme-primary">{task.text}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="text-red-500 hover:text-red-700 transition-colors pixel-border px-2 py-1"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div>
            <h2 className="text-2xl text-theme-primary mb-4">COMPLETED TASKS</h2>
            <div className="space-y-3">
              {completedTasks.map((task) => (
                <div
                  key={task.id}
                  className="pixel-card p-4 flex items-center justify-between bg-green-50"
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleToggleTask(task.id)}
                      className="w-6 h-6 pixel-border bg-green-500 text-white flex items-center justify-center"
                    >
                      ✓
                    </button>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 pixel-border text-xs font-bold opacity-60 ${getPriorityColor(task.priority)}`}>
                        {getPriorityIcon(task.priority)} {getPriorityLabel(task.priority)}
                      </span>
                      <span className="text-theme-primary line-through">{task.text}</span>
                      <span className="pixel-label text-green-600 font-semibold">+10 XP, +5 💰</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="text-red-500 hover:text-red-700 transition-colors pixel-border px-2 py-1"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {state.tasks.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks yet</h3>
            <p className="text-gray-600">Add your first task to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(Tasks);
