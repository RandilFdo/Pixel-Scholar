import type { AppState } from '../context/AppContext';
import { storageManager } from './offlineStorage';

export interface SyncStatus {
  isOnline: boolean;
  lastSync: number | null;
  pendingChanges: boolean;
  syncInProgress: boolean;
  error: string | null;
}

export interface SyncConflict {
  field: string;
  localValue: any;
  remoteValue: any;
  resolution: 'local' | 'remote' | 'merge' | 'manual';
}

export class OfflineSyncManager {
  private static instance: OfflineSyncManager;
  private syncStatus: SyncStatus = {
    isOnline: navigator.onLine,
    lastSync: null,
    pendingChanges: false,
    syncInProgress: false,
    error: null
  };
  private listeners: Set<(status: SyncStatus) => void> = new Set();
  private syncQueue: AppState[] = [];
  private conflictResolutions: Map<string, SyncConflict> = new Map();

  public static getInstance(): OfflineSyncManager {
    if (!OfflineSyncManager.instance) {
      OfflineSyncManager.instance = new OfflineSyncManager();
      OfflineSyncManager.instance.initialize();
    }
    return OfflineSyncManager.instance;
  }

  private initialize(): void {
    // Listen for online/offline events
    window.addEventListener('online', () => {
      this.syncStatus.isOnline = true;
      this.notifyListeners();
      this.processSyncQueue();
    });

    window.addEventListener('offline', () => {
      this.syncStatus.isOnline = false;
      this.notifyListeners();
    });

    // Check for pending changes on startup
    this.checkPendingChanges();
  }

  public subscribe(listener: (status: SyncStatus) => void): () => void {
    this.listeners.add(listener);
    listener(this.syncStatus);
    
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.syncStatus));
  }

  public getSyncStatus(): SyncStatus {
    return { ...this.syncStatus };
  }

  public queueForSync(state: AppState): void {
    this.syncQueue.push(state);
    this.syncStatus.pendingChanges = true;
    this.notifyListeners();

    // Auto-sync if online
    if (this.syncStatus.isOnline && !this.syncStatus.syncInProgress) {
      this.processSyncQueue();
    }
  }

  private async processSyncQueue(): Promise<void> {
    if (this.syncQueue.length === 0 || this.syncStatus.syncInProgress) {
      return;
    }

    this.syncStatus.syncInProgress = true;
    this.syncStatus.error = null;
    this.notifyListeners();

    try {
      // Process all queued states
      while (this.syncQueue.length > 0) {
        const state = this.syncQueue.shift();
        if (state) {
          await this.syncState(state);
        }
      }

      this.syncStatus.pendingChanges = false;
      this.syncStatus.lastSync = Date.now();
    } catch (error) {
      this.syncStatus.error = error instanceof Error ? error.message : 'Sync failed';
      console.error('Sync error:', error);
    } finally {
      this.syncStatus.syncInProgress = false;
      this.notifyListeners();
    }
  }

  private async syncState(state: AppState): Promise<void> {
    // For offline-first app, we primarily sync to local storage
    // In a real app, this would sync to a remote server
    
    try {
      // Save to local storage
      const success = storageManager.saveAppState(state);
      
      if (!success) {
        throw new Error('Failed to save to local storage');
      }

      // Simulate remote sync (in a real app, this would be an API call)
      await this.simulateRemoteSync(state);
      
    } catch (error) {
      // Re-queue the state if sync failed
      this.syncQueue.unshift(state);
      throw error;
    }
  }

  private async simulateRemoteSync(_state: AppState): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate occasional network errors
    if (Math.random() < 0.1) {
      throw new Error('Network error during sync');
    }
  }

  public forceSync(): Promise<void> {
    return this.processSyncQueue();
  }

  public checkPendingChanges(): void {
    // Check if there are unsaved changes
    const currentState = storageManager.loadAppState();
    if (currentState) {
      this.syncStatus.pendingChanges = true;
      this.notifyListeners();
    }
  }

  public resolveConflict(conflictId: string, resolution: SyncConflict['resolution']): void {
    const conflict = this.conflictResolutions.get(conflictId);
    if (conflict) {
      conflict.resolution = resolution;
      this.conflictResolutions.set(conflictId, conflict);
    }
  }

  public getConflicts(): SyncConflict[] {
    return Array.from(this.conflictResolutions.values());
  }

  public clearConflicts(): void {
    this.conflictResolutions.clear();
  }

  public exportSyncData(): string {
    const syncData = {
      version: '1.0.0',
      timestamp: Date.now(),
      syncStatus: this.syncStatus,
      syncQueue: this.syncQueue,
      conflicts: Array.from(this.conflictResolutions.entries())
    };
    
    return JSON.stringify(syncData, null, 2);
  }

  public importSyncData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.syncQueue) {
        this.syncQueue = data.syncQueue;
      }
      
      if (data.conflicts) {
        this.conflictResolutions = new Map(data.conflicts);
      }
      
      return true;
    } catch (error) {
      console.error('Failed to import sync data:', error);
      return false;
    }
  }

  public getSyncStats(): {
    queueLength: number;
    conflictCount: number;
    lastSyncTime: number | null;
    isOnline: boolean;
  } {
    return {
      queueLength: this.syncQueue.length,
      conflictCount: this.conflictResolutions.size,
      lastSyncTime: this.syncStatus.lastSync,
      isOnline: this.syncStatus.isOnline
    };
  }

  public clearSyncQueue(): void {
    this.syncQueue = [];
    this.syncStatus.pendingChanges = false;
    this.notifyListeners();
  }

  public resetSync(): void {
    this.syncQueue = [];
    this.conflictResolutions.clear();
    this.syncStatus = {
      isOnline: navigator.onLine,
      lastSync: null,
      pendingChanges: false,
      syncInProgress: false,
      error: null
    };
    this.notifyListeners();
  }
}

export const offlineSync = OfflineSyncManager.getInstance();
