import React, { useState, memo } from 'react';
import { useApp } from '../context/AppContext';

interface NamePromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NamePromptModal: React.FC<NamePromptModalProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useApp();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      if (!name.trim()) {
        setError('Please enter your name');
        setLoading(false);
        return;
      }

      if (name.trim().length < 2) {
        setError('Name must be at least 2 characters long');
        setLoading(false);
        return;
      }

      // Save username to state
      dispatch({ type: 'SET_USERNAME', payload: name.trim() });

      showNotification(`Welcome to Pixel Scholar, ${name.trim()}! Your journey begins now!`, 'success');
      onClose();
    } catch (error) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
        <span class="notification-message">${message}</span>
      </div>
    `;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
      color: white;
      padding: 16px 24px;
      border: 2px solid #000;
      border-radius: 8px;
      box-shadow: 4px 4px 0px #000;
      font-family: 'Press Start 2P', cursive;
      font-size: 10px;
      z-index: 10000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 4000);
  };


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-theme={state.theme}>
      <div className="pixel-card p-8 max-w-md w-full bg-white dark:bg-gray-800">
        <div className="text-center mb-6">
          <div className="monster-showcase mb-4">
            <img 
              src="/1st evolution.png" 
              alt="Carrobit" 
              className="w-24 h-24 object-contain mx-auto mb-4 pixel-border" 
              style={{ imageRendering: 'pixelated' }}
            />
            <h3 className="text-lg text-gray-900 font-bold mb-2">Carrobit</h3>
            <p className="text-sm text-gray-700 mb-4">Your first study companion!</p>
          </div>
          
          <h2 className="text-2xl pixel-text-gradient mb-4">
            WHAT'S YOUR NAME?
          </h2>
          <p className="text-theme-secondary text-sm mb-6">
            Your study companion wants to know what to call you!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-theme-primary mb-2">
              ENTER YOUR NAME
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pixel-border px-3 py-2 text-theme-primary bg-white dark:bg-gray-700 text-center text-lg"
              placeholder="Type your name here..."
              required
              autoFocus
            />
          </div>

          {error && (
            <div className="pixel-border p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full pixel-border py-3 text-sm font-bold transition-all duration-100 ${
              loading
                ? 'btn-theme-secondary opacity-50 cursor-not-allowed'
                : 'btn-theme-primary pixel-shadow hover:translate-x-1 hover:translate-y-1'
            }`}
          >
            {loading ? 'SAVING...' : 'START MY JOURNEY!'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-theme-secondary">
            You can change this later in settings
          </p>
        </div>
      </div>
    </div>
  );
};

export default memo(NamePromptModal);
