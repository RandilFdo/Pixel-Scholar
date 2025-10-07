import React, { useState, memo } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { useApp } from '../context/AppContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'signup';
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, mode }) => {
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

        // Create user account
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Create user profile in Firestore
        await setDoc(doc(db, 'users', user.uid), {
          email: user.email,
          username: username.trim(),
          xp: 0,
          coins: 0,
          streak: 0,
          level: 1,
          createdAt: new Date(),
          lastLogin: new Date(),
          monsters: [],
          currentMonster: 'chicken-1'
        });

        // Initialize app state for new user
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

        showNotification('Account created successfully! Welcome to Pixel Scholar!', 'success');
        onClose();
      } else {
        // Sign in existing user
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Load user data from Firestore
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          dispatch({
            type: 'LOAD_STATE',
            payload: {
              xp: userData.xp || 0,
              coins: userData.coins || 0,
              streak: userData.streak || 0,
              lastLogin: new Date().toISOString(),
              tasks: userData.tasks || [],
              exams: userData.exams || [],
              notes: userData.notes || [],
              selectedBackground: userData.selectedBackground || 'default',
              customBackgrounds: userData.customBackgrounds || [],
              showSettings: false,
              theme: userData.theme || 'light',
              monsters: userData.monsters || [],
              currentMonster: userData.currentMonster || 'chicken-1',
              username: userData.username || ''
            }
          });
        }

        showNotification('Welcome back to Pixel Scholar!', 'success');
        onClose();
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      switch (error.code) {
        case 'auth/email-already-in-use':
          setError('This email is already registered. Try logging in instead.');
          break;
        case 'auth/weak-password':
          setError('Password is too weak. Please choose a stronger password.');
          break;
        case 'auth/invalid-email':
          setError('Please enter a valid email address.');
          break;
        case 'auth/user-not-found':
          setError('No account found with this email. Please sign up first.');
          break;
        case 'auth/wrong-password':
          setError('Incorrect password. Please try again.');
          break;
        case 'auth/too-many-requests':
          setError('Too many failed attempts. Please try again later.');
          break;
        default:
          setError('An error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
        <span class="notification-message">${message}</span>
      </div>
    `;
    
    // Add styles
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
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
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
            {mode === 'login' ? 'WELCOME BACK' : 'JOIN PIXEL SCHOLAR'}
          </h2>
          <button
            onClick={handleClose}
            className="pixel-border px-3 py-1 text-xs font-bold btn-theme-secondary hover:bg-red-100 dark:hover:bg-red-900"
          >
            ✕ CLOSE
          </button>
        </div>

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
            {loading ? 'LOADING...' : mode === 'login' ? 'LOG IN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-theme-secondary">
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => {
                // This would switch between login/signup modes
                // For now, we'll just show the current mode
                console.log('Switch mode');
              }}
              className="text-green-600 dark:text-green-400 font-bold hover:underline"
            >
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default memo(AuthModal);
