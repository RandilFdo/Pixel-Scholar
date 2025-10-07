import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const { state, dispatch } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: 'pixel-icon-home-black' },
    { id: 'tasks', label: 'Tasks', icon: 'pixel-icon-tasks-black' },
    { id: 'planner', label: 'Planner', icon: 'pixel-icon-planner-black' },
    { id: 'timer', label: 'Timer', icon: 'pixel-icon-timer-black' },
    { id: 'notes', label: 'Notes', icon: 'pixel-icon-notes-black' },
    { id: 'monster', label: 'Monster', icon: 'pixel-icon-monster-black' },
  ];

  const toggleSettings = () => {
    dispatch({ type: 'TOGGLE_SETTINGS' });
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  const handlePremium = () => {
    // Premium functionality placeholder
    alert('Premium features coming soon! 🎉');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handlePageChange = (pageId: string) => {
    onPageChange(pageId);
    setIsMobileMenuOpen(false);
  };


  return (
    <nav className="fixed top-0 left-0 right-0 pixel-nav z-50" data-theme={state.theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Logo and Stats */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <h1 className="text-xl pixel-text-gradient whitespace-nowrap">
              PIXEL SCHOLAR
            </h1>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 pixel-border px-3 py-1 bg-green-100">
                <span className="pixel-icon pixel-icon-xp"></span>
                <span className="pixel-label text-green-700">XP:</span>
                <span className="pixel-label font-bold text-green-600">{state.xp.toLocaleString()}</span>
              </div>
              <div className="flex items-center space-x-2 pixel-border px-3 py-1 bg-yellow-100">
                <span className="pixel-icon pixel-icon-coins"></span>
                <span className="pixel-label font-bold text-yellow-600">{state.coins.toLocaleString()}</span>
              </div>
            </div>
          </div>
          
          {/* Right side - Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2 flex-shrink-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`px-3 py-2 pixel-border text-xs font-bold transition-all duration-100 ${
                  currentPage === item.id
                    ? 'btn-theme-primary pixel-shadow'
                    : 'btn-theme-secondary'
                }`}
              >
                <span className={`pixel-icon ${item.icon} mr-1`}></span>
                {item.label}
              </button>
            ))}
            <button
              onClick={handlePremium}
              className="px-3 py-2 pixel-border text-xs font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:from-yellow-500 hover:to-orange-600 transition-all duration-100 pixel-shadow"
            >
              ⭐ PREMIUM
            </button>
            <button
              onClick={toggleTheme}
              className="btn-theme-secondary px-3 py-2 text-xs font-bold"
            >
              {state.theme === 'light' ? '🌙 DARK' : '☀️ LIGHT'}
            </button>
            <button
              onClick={toggleSettings}
              className="btn-theme-secondary px-3 py-2 text-xs font-bold"
            >
              <span className="pixel-icon pixel-icon-settings-black mr-1"></span>
              SETTINGS
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2 flex-shrink-0">
            <button
              onClick={handlePremium}
              className="px-2 py-1 pixel-border text-xs font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:from-yellow-500 hover:to-orange-600 transition-all duration-100 pixel-shadow whitespace-nowrap"
            >
              ⭐
            </button>
            <button
              onClick={toggleMobileMenu}
              className="pixel-border px-3 py-2 text-xs font-bold btn-theme-secondary whitespace-nowrap"
            >
              ☰ MENU
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-gray-800 pixel-border border-t-0 z-40">
            <div className="px-4 py-2 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handlePageChange(item.id)}
                  className={`w-full text-left px-3 py-2 pixel-border text-xs font-bold transition-all duration-100 ${
                    currentPage === item.id
                      ? 'btn-theme-primary pixel-shadow'
                      : 'btn-theme-secondary'
                  }`}
                >
                  <span className={`pixel-icon ${item.icon} mr-2`}></span>
                  {item.label}
                </button>
              ))}
              <div className="border-t border-gray-300 dark:border-gray-600 pt-2 mt-2">
                <button
                  onClick={toggleTheme}
                  className="w-full text-left px-3 py-2 pixel-border text-xs font-bold btn-theme-secondary mb-2"
                >
                  {state.theme === 'light' ? '🌙 DARK MODE' : '☀️ LIGHT MODE'}
                </button>
                <button
                  onClick={toggleSettings}
                  className="w-full text-left px-3 py-2 pixel-border text-xs font-bold btn-theme-secondary"
                >
                  <span className="pixel-icon pixel-icon-settings-black mr-2"></span>
                  SETTINGS
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
