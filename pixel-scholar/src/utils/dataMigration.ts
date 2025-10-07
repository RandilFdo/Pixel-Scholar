import type { AppState } from '../context/AppContext';

export interface MigrationResult {
  success: boolean;
  migratedData?: AppState;
  errors?: string[];
}

export class DataMigrationManager {
  private static instance: DataMigrationManager;
  private migrations: Map<string, (data: any) => any> = new Map();

  public static getInstance(): DataMigrationManager {
    if (!DataMigrationManager.instance) {
      DataMigrationManager.instance = new DataMigrationManager();
      DataMigrationManager.instance.registerMigrations();
    }
    return DataMigrationManager.instance;
  }

  private registerMigrations(): void {
    // Migration from version 1.0.0 to 1.1.0 (example)
    this.migrations.set('1.0.0->1.1.0', (data: any) => {
      const migrated = { ...data };
      
      // Add new fields with default values
      if (!migrated.monsters) {
        migrated.monsters = [];
      }
      
      if (!migrated.currentMonster) {
        migrated.currentMonster = 'chicken-1';
      }

      if (!migrated.customBackgrounds) {
        migrated.customBackgrounds = [];
      }

      // Migrate task priorities if they don't exist
      if (migrated.tasks) {
        migrated.tasks = migrated.tasks.map((task: any) => ({
          ...task,
          priority: task.priority || 'medium'
        }));
      }

      return migrated;
    });

    // Add more migrations as needed
  }

  public migrateData(data: any, fromVersion: string, toVersion: string): MigrationResult {
    try {
      let currentData = { ...data };
      const migrationKey = `${fromVersion}->${toVersion}`;
      
      if (this.migrations.has(migrationKey)) {
        const migration = this.migrations.get(migrationKey);
        if (migration) {
          currentData = migration(currentData);
        }
      }

      return {
        success: true,
        migratedData: currentData as AppState
      };
    } catch (error) {
      return {
        success: false,
        errors: [`Migration failed: ${error}`]
      };
    }
  }

  public getAvailableMigrations(): string[] {
    return Array.from(this.migrations.keys());
  }

  public validateDataStructure(data: any): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Check required fields
    const requiredFields = ['xp', 'coins', 'streak', 'tasks', 'exams', 'notes', 'monsters'];
    for (const field of requiredFields) {
      if (!(field in data)) {
        errors.push(`Missing required field: ${field}`);
      }
    }

    // Check data types
    if (data.tasks && !Array.isArray(data.tasks)) {
      errors.push('Tasks must be an array');
    }

    if (data.exams && !Array.isArray(data.exams)) {
      errors.push('Exams must be an array');
    }

    if (data.notes && !Array.isArray(data.notes)) {
      errors.push('Notes must be an array');
    }

    if (data.monsters && !Array.isArray(data.monsters)) {
      errors.push('Monsters must be an array');
    }

    // Check task structure
    if (data.tasks && Array.isArray(data.tasks)) {
      data.tasks.forEach((task: any, index: number) => {
        if (!task.id || !task.text || typeof task.completed !== 'boolean') {
          errors.push(`Invalid task structure at index ${index}`);
        }
      });
    }

    // Check exam structure
    if (data.exams && Array.isArray(data.exams)) {
      data.exams.forEach((exam: any, index: number) => {
        if (!exam.id || !exam.name || !exam.date) {
          errors.push(`Invalid exam structure at index ${index}`);
        }
      });
    }

    // Check note structure
    if (data.notes && Array.isArray(data.notes)) {
      data.notes.forEach((note: any, index: number) => {
        if (!note.id || !note.title || !note.content) {
          errors.push(`Invalid note structure at index ${index}`);
        }
      });
    }

    // Check monster structure
    if (data.monsters && Array.isArray(data.monsters)) {
      data.monsters.forEach((monster: any, index: number) => {
        if (!monster.id || !monster.name || !monster.rarity) {
          errors.push(`Invalid monster structure at index ${index}`);
        }
      });
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  public repairData(data: any): AppState {
    const repaired: AppState = {
      xp: typeof data.xp === 'number' ? data.xp : 0,
      coins: typeof data.coins === 'number' ? data.coins : 0,
      streak: typeof data.streak === 'number' ? data.streak : 0,
      lastLogin: data.lastLogin || null,
      tasks: Array.isArray(data.tasks) ? data.tasks.map((task: any) => ({
        id: task.id || Math.random().toString(36).substr(2, 9),
        text: task.text || 'Untitled Task',
        completed: typeof task.completed === 'boolean' ? task.completed : false,
        createdAt: task.createdAt ? new Date(task.createdAt) : new Date(),
        priority: task.priority || 'medium',
        dueDate: task.dueDate
      })) : [],
      exams: Array.isArray(data.exams) ? data.exams.map((exam: any) => ({
        id: exam.id || Math.random().toString(36).substr(2, 9),
        name: exam.name || 'Untitled Exam',
        date: exam.date || new Date().toISOString().split('T')[0],
        createdAt: exam.createdAt ? new Date(exam.createdAt) : new Date()
      })) : [],
      notes: Array.isArray(data.notes) ? data.notes.map((note: any) => ({
        id: note.id || Math.random().toString(36).substr(2, 9),
        title: note.title || 'Untitled Note',
        content: note.content || '',
        createdAt: note.createdAt ? new Date(note.createdAt) : new Date(),
        updatedAt: note.updatedAt ? new Date(note.updatedAt) : new Date()
      })) : [],
      selectedBackground: data.selectedBackground || 'default',
      customBackgrounds: Array.isArray(data.customBackgrounds) ? data.customBackgrounds : [],
      showSettings: false,
      theme: data.theme || 'light',
      monsters: Array.isArray(data.monsters) ? data.monsters : [],
      currentMonster: data.currentMonster || 'chicken-1',
      username: data.username || ''
    };

    return repaired;
  }
}

export const dataMigration = DataMigrationManager.getInstance();
