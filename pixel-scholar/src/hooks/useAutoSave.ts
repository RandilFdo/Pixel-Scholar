import { useEffect, useRef } from 'react';
import type { AppState } from '../context/AppContext';
import { storageManager } from '../utils/offlineStorage';

interface UseAutoSaveOptions {
  enabled?: boolean;
  interval?: number; // in milliseconds
  debounceDelay?: number; // in milliseconds
}

export const useAutoSave = (
  state: AppState,
  options: UseAutoSaveOptions = {}
) => {
  const {
    enabled = true,
    interval = 30000, // 30 seconds
    debounceDelay = 1000 // 1 second
  } = options;

  const lastSavedRef = useRef<number>(0);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced save function
  const saveData = () => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(() => {
      try {
        const success = storageManager.saveAppState(state);
        if (success) {
          lastSavedRef.current = Date.now();
          console.log('Auto-save completed');
        } else {
          console.warn('Auto-save failed');
        }
      } catch (error) {
        console.error('Auto-save error:', error);
      }
    }, debounceDelay);
  };

  // Save on state changes
  useEffect(() => {
    if (!enabled) return;

    saveData();

    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [state, enabled, debounceDelay]);

  // Periodic save
  useEffect(() => {
    if (!enabled) return;

    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const timeSinceLastSave = now - lastSavedRef.current;
      
      // Only save if it's been more than the interval since last save
      if (timeSinceLastSave >= interval) {
        saveData();
      }
    }, interval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, interval]);

  // Save before page unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      // Force immediate save without debounce
      try {
        storageManager.saveAppState(state);
      } catch (error) {
        console.error('Emergency save failed:', error);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [state]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    lastSaved: lastSavedRef.current,
    saveNow: () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
      saveData();
    }
  };
};
