import React, { useState, memo } from 'react';
import { useApp } from '../context/AppContext';
import { useBackground } from '../hooks/useBackground';

const Planner: React.FC = () => {
  const { state, dispatch } = useApp();
  const { backgroundClass, backgroundStyle } = useBackground();
  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState('');

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (examName.trim() && examDate) {
      const exam = {
        id: Date.now().toString(),
        name: examName.trim(),
        date: examDate,
        createdAt: new Date(),
      };
      dispatch({ type: 'ADD_EXAM', payload: exam });
      setExamName('');
      setExamDate('');
    }
  };

  const handleDeleteExam = (id: string) => {
    dispatch({ type: 'DELETE_EXAM', payload: id });
  };

  const getDaysUntilExam = (examDate: string) => {
    const today = new Date();
    const exam = new Date(examDate);
    const diffTime = exam.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyColor = (daysLeft: number) => {
    if (daysLeft < 0) return 'text-red-600 bg-red-100';
    if (daysLeft <= 7) return 'text-red-600 bg-red-100';
    if (daysLeft <= 14) return 'text-orange-600 bg-orange-100';
    if (daysLeft <= 30) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getUrgencyText = (daysLeft: number) => {
    if (daysLeft < 0) return 'Overdue';
    if (daysLeft === 0) return 'Today';
    if (daysLeft === 1) return 'Tomorrow';
    return `${daysLeft} days left`;
  };

  const sortedExams = [...state.exams].sort((a, b) => {
    const daysA = getDaysUntilExam(a.date);
    const daysB = getDaysUntilExam(b.date);
    return daysA - daysB;
  });

  return (
    <div 
      className={`pt-20 px-4 py-8 ${backgroundClass} min-h-screen`} 
      data-theme={state.theme}
      style={backgroundStyle}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl pixel-text-gradient mb-6">EXAM PLANNER 📅</h1>
          <p className="text-xl text-theme-secondary max-w-2xl mx-auto">
            Track your upcoming exams and stay on top of your study schedule
          </p>
        </div>

        {/* Add Exam Form */}
        <div className="pixel-card p-8 mb-8">
          <form onSubmit={handleAddExam} className="space-y-6">
            <div>
              <label htmlFor="examName" className="block pixel-label text-theme-secondary mb-2">
                EXAM NAME
              </label>
              <input
                type="text"
                id="examName"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                placeholder="e.g., Math Final Exam"
                className="input-pixel w-full"
              />
            </div>
            <div>
              <label htmlFor="examDate" className="block pixel-label text-theme-secondary mb-2">
                EXAM DATE
              </label>
              <input
                type="date"
                id="examDate"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="input-pixel w-full"
              />
            </div>
            <button
              type="submit"
              className="btn-pixel-primary w-full"
            >
              ADD EXAM
            </button>
          </form>
        </div>

        {/* Exam Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="pixel-card p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">{state.exams.length}</div>
            <div className="pixel-label text-theme-secondary">TOTAL EXAMS</div>
          </div>
          <div className="pixel-card p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {state.exams.filter(exam => getDaysUntilExam(exam.date) <= 7 && getDaysUntilExam(exam.date) >= 0).length}
            </div>
            <div className="pixel-label text-theme-secondary">THIS WEEK</div>
          </div>
          <div className="pixel-card p-6 text-center sm:col-span-2 lg:col-span-1">
            <div className="text-3xl font-bold text-red-600 mb-2">
              {state.exams.filter(exam => getDaysUntilExam(exam.date) < 0).length}
            </div>
            <div className="pixel-label text-theme-secondary">OVERDUE</div>
          </div>
        </div>

        {/* Exams List */}
        {sortedExams.length > 0 ? (
          <div className="space-y-4">
            <h2 className="text-2xl text-theme-primary mb-6">UPCOMING EXAMS</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {sortedExams.map((exam) => {
                const daysLeft = getDaysUntilExam(exam.date);
                const urgencyClass = getUrgencyColor(daysLeft);
                const urgencyText = getUrgencyText(daysLeft);
                
                return (
                  <div
                    key={exam.id}
                    className="pixel-card p-6 flex flex-col sm:flex-row sm:items-center justify-between"
                  >
                    <div className="flex-1 mb-4 sm:mb-0">
                      <h3 className="text-lg text-theme-primary mb-2">{exam.name}</h3>
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                        <span className="pixel-label text-theme-secondary">
                          📅 {new Date(exam.date).toLocaleDateString()}
                        </span>
                        <span className={`px-3 py-1 pixel-border text-sm font-medium ${urgencyClass}`}>
                          {urgencyText}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteExam(exam.id)}
                      className="text-red-500 hover:text-red-700 transition-colors pixel-border px-3 py-1 self-start sm:self-auto"
                    >
                      🗑️
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl text-theme-primary mb-2">NO EXAMS PLANNED</h3>
            <p className="text-theme-secondary">Add your first exam to start tracking!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(Planner);
