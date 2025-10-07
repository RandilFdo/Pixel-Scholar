import { useState, lazy, Suspense, useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation';
import Settings from './components/Settings';
import AuthModal from './components/AuthModal';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './config/firebase';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const Tasks = lazy(() => import('./pages/Tasks'));
const Planner = lazy(() => import('./pages/Planner'));
const Timer = lazy(() => import('./pages/Timer'));
const Notes = lazy(() => import('./pages/Notes'));
const Monster = lazy(() => import('./pages/Monster'));

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Check for auth parameter in URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const authParam = urlParams.get('auth');
    
    // Check if user is already authenticated
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is already authenticated, don't show auth modal
        console.log('User already authenticated:', user.email);
        setShowAuthModal(false);
      } else if (authParam === 'login' || authParam === 'signup') {
        // User not authenticated and auth parameter present, show modal
        setAuthMode(authParam);
        setShowAuthModal(true);
      }
    });
    
    // Clean up URL
    if (authParam) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleCloseAuth = () => {
    setShowAuthModal(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'tasks':
        return <Tasks />;
      case 'planner':
        return <Planner />;
      case 'timer':
        return <Timer />;
      case 'notes':
        return <Notes />;
      case 'monster':
        return <Monster />;
      default:
        return <Home />;
    }
  };

  const LoadingSpinner = () => (
    <div className="flex items-center justify-center min-h-screen">
      <div className="pixel-card p-8 text-center">
        <div className="text-4xl mb-4">⏳</div>
        <div className="pixel-label text-gray-600">LOADING...</div>
      </div>
    </div>
  );

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <Suspense fallback={<LoadingSpinner />}>
          {renderPage()}
        </Suspense>
        <Settings />
        <AuthModal
          isOpen={showAuthModal}
          onClose={handleCloseAuth}
          mode={authMode}
        />
      </div>
    </AppProvider>
  );
}

export default App;
