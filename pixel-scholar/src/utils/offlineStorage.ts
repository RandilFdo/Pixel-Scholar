import type { AppState, Task, Exam, Note, Monster } from '../context/AppContext';

// Storage keys for different data types
export const STORAGE_KEYS = {
  APP_STATE: 'pixel-scholar-state',
  TASKS: 'pixel-scholar-tasks',
  EXAMS: 'pixel-scholar-exams',
  NOTES: 'pixel-scholar-notes',
  MONSTERS: 'pixel-scholar-monsters',
  SETTINGS: 'pixel-scholar-settings',
  BACKUP: 'pixel-scholar-backup',
  VERSION: 'pixel-scholar-version'
} as const;

// Current app version for data migration
export const APP_VERSION = '1.0.0';

// Data migration versions
export const MIGRATION_VERSIONS = [
  '1.0.0'
] as const;

export interface BackupData {
  version: string;
  timestamp: number;
  data: AppState;
  metadata: {
    totalTasks: number;
    totalExams: number;
    totalNotes: number;
    unlockedMonsters: number;
    totalXP: number;
    totalCoins: number;
    streak: number;
  };
}

export interface StorageStats {
  totalSize: number;
  lastBackup: number | null;
  dataIntegrity: boolean;
  version: string;
  itemCounts: {
    tasks: number;
    exams: number;
    notes: number;
    monsters: number;
  };
}

class OfflineStorageManager {
  private static instance: OfflineStorageManager;

  public static getInstance(): OfflineStorageManager {
    if (!OfflineStorageManager.instance) {
      OfflineStorageManager.instance = new OfflineStorageManager();
    }
    return OfflineStorageManager.instance;
  }

  // Save complete app state
  public saveAppState(state: AppState): boolean {
    try {
      const stateWithVersion = {
        ...state,
        _version: APP_VERSION,
        _lastSaved: Date.now()
      };
      
      localStorage.setItem(STORAGE_KEYS.APP_STATE, JSON.stringify(stateWithVersion));
      this.updateVersion(APP_VERSION);
      return true;
    } catch (error) {
      console.error('Failed to save app state:', error);
      return false;
    }
  }

  // Load complete app state
  public loadAppState(): AppState | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.APP_STATE);
      if (!saved) return null;

      const parsed = JSON.parse(saved);
      
      // Convert date strings back to Date objects
      if (parsed.tasks) {
        parsed.tasks = parsed.tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt)
        }));
      }
      
      if (parsed.exams) {
        parsed.exams = parsed.exams.map((exam: any) => ({
          ...exam,
          createdAt: new Date(exam.createdAt)
        }));
      }
      
      if (parsed.notes) {
        parsed.notes = parsed.notes.map((note: any) => ({
          ...note,
          createdAt: new Date(note.createdAt),
          updatedAt: new Date(note.updatedAt)
        }));
      }

      return parsed;
    } catch (error) {
      console.error('Failed to load app state:', error);
      return null;
    }
  }

  // Save individual data types
  public saveTasks(tasks: Task[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error('Failed to save tasks:', error);
      return false;
    }
  }

  public saveExams(exams: Exam[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(exams));
      return true;
    } catch (error) {
      console.error('Failed to save exams:', error);
      return false;
    }
  }

  public saveNotes(notes: Note[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
      return true;
    } catch (error) {
      console.error('Failed to save notes:', error);
      return false;
    }
  }

  public saveMonsters(monsters: Monster[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.MONSTERS, JSON.stringify(monsters));
      return true;
    } catch (error) {
      console.error('Failed to save monsters:', error);
      return false;
    }
  }

  // Load individual data types
  public loadTasks(): Task[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
      if (!saved) return [];
      
      const tasks = JSON.parse(saved);
      return tasks.map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt)
      }));
    } catch (error) {
      console.error('Failed to load tasks:', error);
      return [];
    }
  }

  public loadExams(): Exam[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EXAMS);
      if (!saved) return [];
      
      const exams = JSON.parse(saved);
      return exams.map((exam: any) => ({
        ...exam,
        createdAt: new Date(exam.createdAt)
      }));
    } catch (error) {
      console.error('Failed to load exams:', error);
      return [];
    }
  }

  public loadNotes(): Note[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTES);
      if (!saved) return [];
      
      const notes = JSON.parse(saved);
      return notes.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt)
      }));
    } catch (error) {
      console.error('Failed to load notes:', error);
      return [];
    }
  }

  public loadMonsters(): Monster[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MONSTERS);
      if (!saved) return [];
      return JSON.parse(saved);
    } catch (error) {
      console.error('Failed to load monsters:', error);
      return [];
    }
  }

  // Create backup
  public createBackup(state: AppState): BackupData {
    const backup: BackupData = {
      version: APP_VERSION,
      timestamp: Date.now(),
      data: state,
      metadata: {
        totalTasks: state.tasks.length,
        totalExams: state.exams.length,
        totalNotes: state.notes.length,
        unlockedMonsters: state.monsters.filter(m => m.unlocked).length,
        totalXP: state.xp,
        totalCoins: state.coins,
        streak: state.streak
      }
    };

    try {
      localStorage.setItem(STORAGE_KEYS.BACKUP, JSON.stringify(backup));
      return backup;
    } catch (error) {
      console.error('Failed to create backup:', error);
      throw error;
    }
  }

  // Load backup
  public loadBackup(): BackupData | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BACKUP);
      if (!saved) return null;
      return JSON.parse(saved);
    } catch (error) {
      console.error('Failed to load backup:', error);
      return null;
    }
  }

  // Export data as JSON file
  public exportData(state: AppState): string {
    const exportData = {
      version: APP_VERSION,
      timestamp: Date.now(),
      appState: state,
      backup: this.createBackup(state)
    };
    
    return JSON.stringify(exportData, null, 2);
  }

  // Import data from JSON file
  public importData(jsonData: string): AppState | null {
    try {
      const parsed = JSON.parse(jsonData);
      
      if (parsed.appState) {
        // Convert date strings back to Date objects
        if (parsed.appState.tasks) {
          parsed.appState.tasks = parsed.appState.tasks.map((task: any) => ({
            ...task,
            createdAt: new Date(task.createdAt)
          }));
        }
        
        if (parsed.appState.exams) {
          parsed.appState.exams = parsed.appState.exams.map((exam: any) => ({
            ...exam,
            createdAt: new Date(exam.createdAt)
          }));
        }
        
        if (parsed.appState.notes) {
          parsed.appState.notes = parsed.appState.notes.map((note: any) => ({
            ...note,
            createdAt: new Date(note.createdAt),
            updatedAt: new Date(note.updatedAt)
          }));
        }

        return parsed.appState;
      }
      
      return null;
    } catch (error) {
      console.error('Failed to import data:', error);
      return null;
    }
  }

  // Get storage statistics
  public getStorageStats(): StorageStats {
    const stats: StorageStats = {
      totalSize: 0,
      lastBackup: null,
      dataIntegrity: true,
      version: this.getVersion(),
      itemCounts: {
        tasks: 0,
        exams: 0,
        notes: 0,
        monsters: 0
      }
    };

    try {
      // Calculate total size
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('pixel-scholar-')) {
          const value = localStorage.getItem(key);
          if (value) {
            stats.totalSize += value.length;
          }
        }
      }

      // Get backup info
      const backup = this.loadBackup();
      if (backup) {
        stats.lastBackup = backup.timestamp;
      }

      // Get item counts
      stats.itemCounts.tasks = this.loadTasks().length;
      stats.itemCounts.exams = this.loadExams().length;
      stats.itemCounts.notes = this.loadNotes().length;
      stats.itemCounts.monsters = this.loadMonsters().length;

      // Check data integrity
      stats.dataIntegrity = this.validateDataIntegrity();

    } catch (error) {
      console.error('Failed to get storage stats:', error);
      stats.dataIntegrity = false;
    }

    return stats;
  }

  // Validate data integrity
  private validateDataIntegrity(): boolean {
    try {
      const state = this.loadAppState();
      if (!state) return false;

      // Check if all required fields exist
      const requiredFields = ['xp', 'coins', 'streak', 'tasks', 'exams', 'notes', 'monsters'];
      for (const field of requiredFields) {
        if (!(field in state)) {
          return false;
        }
      }

      // Check if arrays are actually arrays
      if (!Array.isArray(state.tasks) || !Array.isArray(state.exams) || 
          !Array.isArray(state.notes) || !Array.isArray(state.monsters)) {
        return false;
      }

      return true;
    } catch (error) {
      return false;
    }
  }

  // Clear all data
  public clearAllData(): boolean {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Failed to clear data:', error);
      return false;
    }
  }

  // Get version
  private getVersion(): string {
    try {
      return localStorage.getItem(STORAGE_KEYS.VERSION) || 'unknown';
    } catch (error) {
      return 'unknown';
    }
  }

  // Update version
  private updateVersion(version: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.VERSION, version);
    } catch (error) {
      console.error('Failed to update version:', error);
    }
  }

  // Check if storage is available
  public isStorageAvailable(): boolean {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (error) {
      return false;
    }
  }

  // Get storage usage percentage
  public getStorageUsage(): number {
    try {
      let used = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('pixel-scholar-')) {
          const value = localStorage.getItem(key);
          if (value) {
            used += value.length;
          }
        }
      }

      // Estimate localStorage limit (usually 5-10MB)
      const estimatedLimit = 5 * 1024 * 1024; // 5MB
      return Math.min((used / estimatedLimit) * 100, 100);
    } catch (error) {
      return 0;
    }
  }
}

export const storageManager = OfflineStorageManager.getInstance();
