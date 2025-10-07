import { useApp } from '../context/AppContext';
import { useEffect } from 'react';

export const useBackground = () => {
  const { state } = useApp();

  // Preload background images for better performance
  useEffect(() => {
    const cacheBuster = Date.now();
    const backgrounds: { [key: string]: string } = {
      'bg-1061221': `/backgrounds/1061221.png?v=${cacheBuster}`,
      'bg-1114362': `/backgrounds/1114362.png?v=${cacheBuster}`,
      'bg-1123121': `/backgrounds/1123121.png?v=${cacheBuster}`,
      'bg-1138740': `/backgrounds/1138740.png?v=${cacheBuster}`,
      'bg-1248273': `/backgrounds/1248273.png?v=${cacheBuster}`,
      'bg-1268195': `/backgrounds/1268195.png?v=${cacheBuster}`,
      'bg-1281520': `/backgrounds/1281520.jpg?v=${cacheBuster}`,
      'bg-1293302': `/backgrounds/1293302.jpg?v=${cacheBuster}`,
    };

    // Preload all background images
    Object.values(backgrounds).forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const getBackgroundClass = () => {
    if (state.selectedBackground === 'default') {
      return 'pixel-bg-default';
    }
    return 'pixel-bg-custom';
  };

  const getBackgroundStyle = () => {
    if (state.selectedBackground === 'default') {
      return {};
    }
    
    // Check if it's a custom background
    if (state.selectedBackground.startsWith('custom-')) {
      const customBg = localStorage.getItem(`custom-bg-${state.selectedBackground}`);
      if (customBg) {
        const overlay = state.theme === 'light' 
          ? 'rgba(15, 23, 42, 0.1)' 
          : 'rgba(0, 0, 0, 0.3)';
        
        return {
          backgroundImage: `linear-gradient(${overlay}, ${overlay}), url(${customBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          imageRendering: 'pixelated' as const,
        };
      }
    }
    
    const cacheBuster = Date.now();
    const backgrounds: { [key: string]: string } = {
      'bg-1061221': `/backgrounds/1061221.png?v=${cacheBuster}`,
      'bg-1114362': `/backgrounds/1114362.png?v=${cacheBuster}`,
      'bg-1123121': `/backgrounds/1123121.png?v=${cacheBuster}`,
      'bg-1138740': `/backgrounds/1138740.png?v=${cacheBuster}`,
      'bg-1248273': `/backgrounds/1248273.png?v=${cacheBuster}`,
      'bg-1268195': `/backgrounds/1268195.png?v=${cacheBuster}`,
      'bg-1281520': `/backgrounds/1281520.jpg?v=${cacheBuster}`,
      'bg-1293302': `/backgrounds/1293302.jpg?v=${cacheBuster}`,
    };

    const backgroundImage = backgrounds[state.selectedBackground];
    if (backgroundImage) {
      const overlay = state.theme === 'light' 
        ? 'rgba(15, 23, 42, 0.1)' 
        : 'rgba(0, 0, 0, 0.3)';
      
      return {
        backgroundImage: `linear-gradient(${overlay}, ${overlay}), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      };
    }
    
    return {};
  };

  return {
    backgroundClass: getBackgroundClass(),
    backgroundStyle: getBackgroundStyle(),
  };
};