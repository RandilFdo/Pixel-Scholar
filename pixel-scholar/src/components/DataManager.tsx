import React, { useState, memo } from 'react';
import { useApp } from '../context/AppContext';
import { storageManager } from '../utils/offlineStorage';
import type { StorageStats } from '../utils/offlineStorage';

interface DataManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

const DataManager: React.FC<DataManagerProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useApp();
  const [stats, setStats] = useState<StorageStats | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setStats(storageManager.getStorageStats());
    }
  }, [isOpen]);

  const handleExport = () => {
    setIsExporting(true);
    try {
      const exportData = storageManager.exportData(state);
      const blob = new Blob([exportData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `pixel-scholar-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    setImportError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedState = storageManager.importData(content);
        
        if (importedState) {
          dispatch({ type: 'LOAD_STATE', payload: importedState });
          setStats(storageManager.getStorageStats());
          alert('Data imported successfully!');
        } else {
          setImportError('Invalid file format');
        }
      } catch (error) {
        setImportError('Failed to import data');
        console.error('Import failed:', error);
      } finally {
        setIsImporting(false);
      }
    };
    
    reader.readAsText(file);
  };

  const handleCreateBackup = () => {
    try {
      const backup = storageManager.createBackup(state);
      setStats(storageManager.getStorageStats());
      alert(`Backup created successfully!\nTimestamp: ${new Date(backup.timestamp).toLocaleString()}`);
    } catch (error) {
      console.error('Backup creation failed:', error);
      alert('Failed to create backup');
    }
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear ALL data? This action cannot be undone!')) {
      if (window.confirm('This will delete everything. Are you absolutely sure?')) {
        storageManager.clearAllData();
        window.location.reload();
      }
    }
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleString();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="pixel-card p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800" data-theme={state.theme}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl text-theme-primary">DATA MANAGER</h3>
          <button
            onClick={onClose}
            className="pixel-border px-3 py-1 text-xs font-bold bg-red-200 text-red-700 hover:bg-red-300 dark:bg-red-800 dark:text-red-200 dark:hover:bg-red-700 transition-all"
          >
            ✕ CLOSE
          </button>
        </div>

        {/* Storage Statistics */}
        {stats && (
          <div className="pixel-card p-4 mb-6 bg-gray-50 dark:bg-gray-700">
            <h4 className="text-lg text-theme-primary mb-4">STORAGE STATISTICS</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-theme-secondary">Total Size</div>
                <div className="font-bold text-theme-primary">{formatBytes(stats.totalSize)}</div>
              </div>
              <div>
                <div className="text-theme-secondary">Usage</div>
                <div className="font-bold text-theme-primary">{storageManager.getStorageUsage().toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-theme-secondary">Data Integrity</div>
                <div className={`font-bold ${stats.dataIntegrity ? 'text-green-600' : 'text-red-600'}`}>
                  {stats.dataIntegrity ? '✓ GOOD' : '✗ CORRUPTED'}
                </div>
              </div>
              <div>
                <div className="text-theme-secondary">Version</div>
                <div className="font-bold text-theme-primary">{stats.version}</div>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="text-theme-secondary mb-2">Item Counts</div>
              <div className="grid grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-theme-secondary">Tasks</div>
                  <div className="font-bold text-theme-primary">{stats.itemCounts.tasks}</div>
                </div>
                <div>
                  <div className="text-theme-secondary">Exams</div>
                  <div className="font-bold text-theme-primary">{stats.itemCounts.exams}</div>
                </div>
                <div>
                  <div className="text-theme-secondary">Notes</div>
                  <div className="font-bold text-theme-primary">{stats.itemCounts.notes}</div>
                </div>
                <div>
                  <div className="text-theme-secondary">Monsters</div>
                  <div className="font-bold text-theme-primary">{stats.itemCounts.monsters}</div>
                </div>
              </div>
            </div>

            {stats.lastBackup && (
              <div className="mt-4">
                <div className="text-theme-secondary">Last Backup</div>
                <div className="font-bold text-theme-primary">{formatDate(stats.lastBackup)}</div>
              </div>
            )}
          </div>
        )}

        {/* Export Section */}
        <div className="pixel-card p-4 mb-6">
          <h4 className="text-lg text-theme-primary mb-4">EXPORT DATA</h4>
          <p className="text-theme-secondary mb-4">
            Export all your data to a JSON file for backup or transfer to another device.
          </p>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="btn-theme-primary px-4 py-2 text-sm font-bold disabled:opacity-50"
          >
            {isExporting ? 'EXPORTING...' : '📥 EXPORT DATA'}
          </button>
        </div>

        {/* Import Section */}
        <div className="pixel-card p-4 mb-6">
          <h4 className="text-lg text-theme-primary mb-4">IMPORT DATA</h4>
          <p className="text-theme-secondary mb-4">
            Import data from a previously exported JSON file. This will replace your current data.
          </p>
          <div className="flex items-center gap-4">
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              disabled={isImporting}
              className="hidden"
              id="import-file"
            />
            <label
              htmlFor="import-file"
              className={`btn-theme-secondary px-4 py-2 text-sm font-bold cursor-pointer ${
                isImporting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isImporting ? 'IMPORTING...' : '📤 IMPORT DATA'}
            </label>
            {importError && (
              <span className="text-red-600 text-sm">{importError}</span>
            )}
          </div>
        </div>

        {/* Backup Section */}
        <div className="pixel-card p-4 mb-6">
          <h4 className="text-lg text-theme-primary mb-4">CREATE BACKUP</h4>
          <p className="text-theme-secondary mb-4">
            Create a local backup of your current data. This is stored in your browser's local storage.
          </p>
          <button
            onClick={handleCreateBackup}
            className="btn-theme-primary px-4 py-2 text-sm font-bold"
          >
            💾 CREATE BACKUP
          </button>
        </div>

        {/* Danger Zone */}
        <div className="pixel-card p-4 border-red-300 dark:border-red-600">
          <h4 className="text-lg text-red-600 dark:text-red-400 mb-4">⚠️ DANGER ZONE</h4>
          <p className="text-theme-secondary mb-4">
            These actions are irreversible and will permanently delete your data.
          </p>
          <button
            onClick={handleClearData}
            className="px-4 py-2 text-sm font-bold bg-red-200 text-red-700 hover:bg-red-300 dark:bg-red-800 dark:text-red-200 dark:hover:bg-red-700 pixel-border transition-all"
          >
            🗑️ CLEAR ALL DATA
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(DataManager);
