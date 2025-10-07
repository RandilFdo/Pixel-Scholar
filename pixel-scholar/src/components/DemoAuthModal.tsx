import React, { useState, memo } from 'react';
import { useApp } from '../context/AppContext';

interface DemoAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'signup';
}

const DemoAuthModal: React.FC<DemoAuthModalProps> = ({ isOpen, onClose, mode }) => {
  const { state, dispatch } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      if (mode === 'signup') {
        if (password !== confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters');
          setLoading(false);
          return;
        }
        if (!username.trim()) {
          setError('Username is required');
          setLoading(false);
          return;
        }

        // Simulate successful signup
        dispatch({
          type: 'LOAD_STATE',
          payload: {
            xp: 0,
            coins: 0,
            streak: 0,
            lastLogin: new Date().toISOString(),
            tasks: [],
            exams: [],
            notes: [],
            selectedBackground: 'default',
            customBackgrounds: [],
            showSettings: false,
            theme: 'light',
            monsters: [],
            currentMonster: 'chicken-1',
            username: '' // Don't set username for signup, let name prompt handle it
          }
        });

        showNotification('Demo account created! Welcome to Pixel Scholar!', 'success');
        onClose();
      } else {
        // Simulate login with demo credentials
        if (email === 'demo@example.com' && password === 'demo123') {
          // Load demo data
          dispatch({
            type: 'LOAD_STATE',
            payload: {
              xp: 1250,
              coins: 340,
              streak: 7,
              lastLogin: new Date().toISOString(),
              tasks: [
                {
                  id: '1',
                  text: 'Complete math homework',
                  completed: false,
                  createdAt: new Date(),
                  priority: 'high',
                  dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                },
                {
                  id: '2',
                  text: 'Study for history exam',
                  completed: true,
                  createdAt: new Date(),
                  priority: 'medium',
                  dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                }
              ],
              exams: [
                {
                  id: '1',
                  name: 'History Final',
                  date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                  createdAt: new Date()
                }
              ],
              notes: [
                {
                  id: '1',
                  title: 'Math Formulas',
                  content: 'Important formulas for calculus...',
                  createdAt: new Date(),
                  updatedAt: new Date()
                }
              ],
              selectedBackground: 'default',
              customBackgrounds: [],
              showSettings: false,
              theme: 'light',
              monsters: [],
              currentMonster: 'chicken-1',
              username: 'Timothy' // Demo user name
            }
          });

          showNotification('Welcome back! Demo data loaded.', 'success');
          onClose();
        } else {
          setError('Invalid credentials. Use demo@example.com / demo123 for demo login.');
        }
      }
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

  const handleClose = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setUsername('');
    setError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-theme={state.theme}>
      <div className="pixel-card p-8 max-w-md w-full bg-white dark:bg-gray-800">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl pixel-text-gradient">
            {mode === 'login' ? 'DEMO LOGIN' : 'DEMO SIGNUP'}
          </h2>
          <button
            onClick={handleClose}
            className="pixel-border px-3 py-1 text-xs font-bold btn-theme-secondary hover:bg-red-100 dark:hover:bg-red-900"
          >
            ✕ CLOSE
          </button>
        </div>

        {mode === 'login' && (
          <div className="mb-4 p-3 pixel-border bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm">
            <strong>Demo Credentials:</strong><br/>
            Email: demo@example.com<br/>
            Password: demo123
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-bold text-theme-primary mb-2">
                USERNAME
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pixel-border px-3 py-2 text-theme-primary bg-white dark:bg-gray-700"
                placeholder="Enter your username"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-theme-primary mb-2">
              EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pixel-border px-3 py-2 text-theme-primary bg-white dark:bg-gray-700"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-theme-primary mb-2">
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pixel-border px-3 py-2 text-theme-primary bg-white dark:bg-gray-700"
              placeholder="Enter your password"
              required
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-bold text-theme-primary mb-2">
                CONFIRM PASSWORD
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pixel-border px-3 py-2 text-theme-primary bg-white dark:bg-gray-700"
                placeholder="Confirm your password"
                required
              />
            </div>
          )}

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
            {loading ? 'LOADING...' : mode === 'login' ? 'DEMO LOGIN' : 'DEMO SIGNUP'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-theme-secondary">
            This is a demo version. For full functionality, set up Firebase authentication.
          </p>
        </div>
      </div>
    </div>
  );
};

export default memo(DemoAuthModal);
