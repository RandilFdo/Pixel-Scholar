import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import DataManager from './DataManager';

const Settings: React.FC = () => {
  const { state, dispatch } = useApp();
  const [showDataManager, setShowDataManager] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const cacheBuster = Date.now();
  const backgrounds = [
    { id: 'default', name: 'Default Pixel', preview: 'data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23e2e8f0" fill-opacity="0.4"%3E%3Cpath d="M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z"/%3E%3C/g%3E%3C/svg%3E' },
    { id: 'bg-1061221', name: 'Background 1', preview: `/backgrounds/1061221.png?v=${cacheBuster}` },
    { id: 'bg-1114362', name: 'Background 2', preview: `/backgrounds/1114362.png?v=${cacheBuster}` },
    { id: 'bg-1123121', name: 'Background 3', preview: `/backgrounds/1123121.png?v=${cacheBuster}` },
    { id: 'bg-1138740', name: 'Background 4', preview: `/backgrounds/1138740.png?v=${cacheBuster}` },
    { id: 'bg-1248273', name: 'Background 5', preview: `/backgrounds/1248273.png?v=${cacheBuster}` },
    { id: 'bg-1268195', name: 'Background 6', preview: `/backgrounds/1268195.png?v=${cacheBuster}` },
    { id: 'bg-1281520', name: 'Background 7', preview: `/backgrounds/1281520.jpg?v=${cacheBuster}` },
    { id: 'bg-1293302', name: 'Background 8', preview: `/backgrounds/1293302.jpg?v=${cacheBuster}` },
  ];

  const handleBackgroundChange = (backgroundId: string) => {
    dispatch({ type: 'SET_BACKGROUND', payload: backgroundId });
  };

  const handleCustomBackgroundUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const dataUrl = e.target?.result as string;
        const customId = `custom-${Date.now()}`;
        
        // Store in localStorage
        localStorage.setItem(`custom-bg-${customId}`, dataUrl);
        
        // Add to state
        dispatch({ type: 'ADD_CUSTOM_BACKGROUND', payload: customId });
        
        // Auto-select the new background
        dispatch({ type: 'SET_BACKGROUND', payload: customId });
        
        alert('Custom background uploaded successfully!');
      } catch (error) {
        console.error('Upload failed:', error);
        alert('Failed to upload background');
      } finally {
        setIsUploading(false);
      }
    };
    
    reader.readAsDataURL(file);
  };

  const handleRemoveCustomBackground = (backgroundId: string) => {
    if (window.confirm('Are you sure you want to remove this custom background?')) {
      // Remove from localStorage
      localStorage.removeItem(`custom-bg-${backgroundId}`);
      
      // Remove from state
      dispatch({ type: 'REMOVE_CUSTOM_BACKGROUND', payload: backgroundId });
      
      // If this was the selected background, switch to default
      if (state.selectedBackground === backgroundId) {
        dispatch({ type: 'SET_BACKGROUND', payload: 'default' });
      }
    }
  };

  const closeSettings = () => {
    dispatch({ type: 'TOGGLE_SETTINGS' });
  };

  if (!state.showSettings) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="pixel-card p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl pixel-text-gradient">SETTINGS ⚙️</h2>
          <button
            onClick={closeSettings}
            className="pixel-border px-4 py-2 bg-red-500 text-white hover:bg-red-600 transition-colors"
          >
            ✕ CLOSE
          </button>
        </div>

        <div className="mb-8">
          <h3 className="text-xl text-theme-primary mb-4">BACKGROUND SELECTION</h3>
          <p className="pixel-label text-theme-secondary mb-6">
            Choose your favorite pixel art background to personalize your study experience!
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {backgrounds.map((bg) => (
              <div
                key={bg.id}
                className={`pixel-border p-2 cursor-pointer transition-all duration-200 ${
                  state.selectedBackground === bg.id
                    ? 'ring-4 ring-green-400 bg-green-100'
                    : 'hover:bg-gray-100'
                }`}
                onClick={() => handleBackgroundChange(bg.id)}
              >
                <div className="aspect-square mb-2 overflow-hidden pixel-border">
                  <img
                    src={bg.preview}
                    alt={bg.name}
                    className="w-full h-full object-cover"
                    style={{ imageRendering: 'pixelated' }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'data:image/svg+xml,%3Csvg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="100" height="100" fill="%23e2e8f0"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" font-family="monospace" font-size="12" fill="%23666"%3EImage%3C/text%3E%3C/svg%3E';
                    }}
                  />
                </div>
                <div className="pixel-label text-xs text-center text-theme-secondary">
                  {bg.name}
                </div>
                {state.selectedBackground === bg.id && (
                  <div className="text-center mt-1">
                    <span className="text-green-600 text-xs font-bold">✓ SELECTED</span>
                  </div>
                )}
              </div>
            ))}
            
            {/* Custom Backgrounds */}
            {state.customBackgrounds.map((customId) => {
              const customBg = localStorage.getItem(`custom-bg-${customId}`);
              return (
                <div
                  key={customId}
                  className={`pixel-border p-2 cursor-pointer transition-all duration-200 ${
                    state.selectedBackground === customId
                      ? 'ring-4 ring-green-400 bg-green-100'
                      : 'hover:bg-gray-100'
                  }`}
                  onClick={() => handleBackgroundChange(customId)}
                >
                  <div className="aspect-square mb-2 overflow-hidden pixel-border relative">
                    <img
                      src={customBg || ''}
                      alt="Custom Background"
                      className="w-full h-full object-cover"
                      style={{ imageRendering: 'pixelated' }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'data:image/svg+xml,%3Csvg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="100" height="100" fill="%23e2e8f0"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" font-family="monospace" font-size="12" fill="%23666"%3EImage%3C/text%3E%3C/svg%3E';
                      }}
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveCustomBackground(customId);
                      }}
                      className="absolute top-1 right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center pixel-border hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                  <div className="pixel-label text-xs text-center text-theme-secondary">
                    Custom
                  </div>
                  {state.selectedBackground === customId && (
                    <div className="text-center mt-1">
                      <span className="text-green-600 text-xs font-bold">✓ SELECTED</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Upload Custom Background */}
          <div className="mt-6 p-4 pixel-border bg-gray-50 dark:bg-gray-700">
            <h4 className="text-lg text-theme-primary mb-2">UPLOAD CUSTOM BACKGROUND</h4>
            <p className="text-sm text-theme-secondary mb-4">
              Upload your own pixel art background (max 5MB, images only)
            </p>
            <div className="flex items-center gap-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleCustomBackgroundUpload}
                disabled={isUploading}
                className="hidden"
                id="custom-bg-upload"
              />
              <label
                htmlFor="custom-bg-upload"
                className={`btn-theme-primary px-4 py-2 text-sm font-bold cursor-pointer ${
                  isUploading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isUploading ? 'UPLOADING...' : '📁 UPLOAD BACKGROUND'}
              </label>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-6 mb-6">
          <h3 className="text-lg text-theme-primary mb-4">CURRENT SETTINGS</h3>
          <div className="pixel-label text-theme-secondary">
            Selected Background: <span className="font-bold">{backgrounds.find(bg => bg.id === state.selectedBackground)?.name || 'Default'}</span>
          </div>
        </div>

        {/* Data Management Section */}
        <div className="border-t border-gray-300 pt-6">
          <h3 className="text-lg text-theme-primary mb-4">DATA MANAGEMENT</h3>
          <p className="pixel-label text-theme-secondary mb-4">
            Manage your offline data, create backups, and export/import your progress.
          </p>
          <button
            onClick={() => setShowDataManager(true)}
            className="btn-theme-primary px-4 py-2 text-sm font-bold"
          >
            💾 MANAGE DATA
          </button>
        </div>
      </div>

      {/* Data Manager Modal */}
      <DataManager 
        isOpen={showDataManager} 
        onClose={() => setShowDataManager(false)} 
      />
    </div>
  );
};

export default Settings;
