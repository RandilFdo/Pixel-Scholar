import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { storageManager } from '../utils/offlineStorage';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  priority: 'high' | 'medium' | 'low';
  dueDate?: string; // YYYY-MM-DD format
}

export interface Exam {
  id: string;
  name: string;
  date: string;
  createdAt: Date;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Monster {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'unrare' | 'rare' | 'ultra-rare' | 'ancient' | 'mystic' | 'legendary';
  levelRequired: number;
  sprite: string;
  unlocked: boolean;
  isEvolution: boolean;
  evolutionStage?: number;
}

export interface AppState {
  xp: number;
  coins: number;
  streak: number;
  lastLogin: string | null;
  tasks: Task[];
  exams: Exam[];
  notes: Note[];
  selectedBackground: string;
  customBackgrounds: string[];
  showSettings: boolean;
  theme: 'light' | 'dark';
  monsters: Monster[];
  currentMonster: string;
  username: string;
}

type AppAction =
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'ADD_EXAM'; payload: Exam }
  | { type: 'DELETE_EXAM'; payload: string }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'COMPLETE_TASK'; payload: string }
  | { type: 'UPDATE_STREAK' }
  | { type: 'SET_BACKGROUND'; payload: string }
  | { type: 'TOGGLE_SETTINGS' }
  | { type: 'TOGGLE_THEME' }
  | { type: 'UNLOCK_MONSTER'; payload: string }
  | { type: 'SET_CURRENT_MONSTER'; payload: string }
  | { type: 'ADD_CUSTOM_BACKGROUND'; payload: string }
  | { type: 'REMOVE_CUSTOM_BACKGROUND'; payload: string }
  | { type: 'SET_USERNAME'; payload: string }
  | { type: 'LOAD_STATE'; payload: AppState };

// Monster data based on the sprites
const monsterData: Monster[] = [
  // Chicken Evolution Line (Main Monster)
  {
    id: 'chicken-1',
    name: 'Carrobit',
    description: 'A sprightly, herb-loving creature known for its boundless energy and oversized tail that stores its favorite snack—carrots. With its expressive ears and cheerful demeanor, Carrobit thrives in lush meadows where it can burrow and bounce freely.',
    rarity: 'common',
    levelRequired: 0,
    sprite: '/1st evolution.png',
    unlocked: true,
    isEvolution: true,
    evolutionStage: 1
  },
  {
    id: 'chicken-2',
    name: 'Verdibun',
    description: 'Verdibun channels the spirit of nature with its vibrant green fur and carrot-wielding stance. Agile and alert, it uses its powerful legs for swift movement and its carrot as both nourishment and weapon.',
    rarity: 'common',
    levelRequired: 10,
    sprite: '/2nd evolution.png',
    unlocked: false,
    isEvolution: true,
    evolutionStage: 2
  },
  {
    id: 'chicken-3',
    name: 'Pixelhop',
    description: 'Pixelhop is a retro-inspired battler with a pixelated charm and a fierce attitude. Its emerald fur and pink eyes give it a striking look, while the carrot it wields is infused with energy from the digital realm.',
    rarity: 'common',
    levelRequired: 25,
    sprite: '/3rd evolution.png',
    unlocked: false,
    isEvolution: true,
    evolutionStage: 3
  },
  
  // Common Monsters
  {
    id: 'dracelix',
    name: 'Dracelix',
    description: 'A hybrid of dragon and insect, gliding silently through forests with its translucent wings. Its segmented limbs and reptilian tail give it unmatched agility, while its glowing green eyes can mesmerize prey.',
    rarity: 'common',
    levelRequired: 5,
    sprite: '/common.png',
    unlocked: false,
    isEvolution: false
  },
  
  // Unrare Monsters
  {
    id: 'toxisaur',
    name: 'Toxisaur',
    description: 'A brawny, land-dwelling beast with a thick tail and a vibrant, toxic hide. Its purple and turquoise coloration warns predators of its potent defenses. Despite its heavy build, Toxisaur can charge with surprising speed.',
    rarity: 'unrare',
    levelRequired: 15,
    sprite: '/unrare.png',
    unlocked: false,
    isEvolution: false
  },
  
  // Rare Monsters
  {
    id: 'abyssadon',
    name: 'Abyssadon',
    description: 'A fusion of elemental might, combining the tectonic strength of land with the fluid grace of the sea. Its body is armored with oceanic patterns and jagged fins, and it can summon tremors or tidal waves depending on its mood.',
    rarity: 'rare',
    levelRequired: 30,
    sprite: '/rare.png',
    unlocked: false,
    isEvolution: false
  },
  
  // Ultra Rare Monsters
  {
    id: 'glacirion',
    name: 'Glacirion',
    description: 'A majestic quadruped with crystalline ice formations sprouting from its back. Its green body channels the vitality of nature, while the icy structures protect it from threats. Glacirion is known to purify the land it walks on.',
    rarity: 'ultra-rare',
    levelRequired: 50,
    sprite: '/ultra rare.png',
    unlocked: false,
    isEvolution: false
  },
  
  // Ancient Monsters
  {
    id: 'frostitusk',
    name: 'Frostitusk',
    description: 'A primal feline beast with a mane of frozen fury and tusks that can shatter stone. Its dark fur is laced with icy veins, and its tail ends in a spiked frost club. Frostitusk roams snowy peaks, guarding sacred grounds.',
    rarity: 'ancient',
    levelRequired: 75,
    sprite: '/ancient.png',
    unlocked: false,
    isEvolution: false
  },
  
  // Mystic Monsters
  {
    id: 'hydroar',
    name: 'Hydroar',
    description: 'A fearsome fusion of flame and shadow, bearing the brute force of Emboar and the chaotic energy of Hydreigon. Its fiery mane blazes with intensity, while its multiple heads whisper strategies mid-battle.',
    rarity: 'mystic',
    levelRequired: 100,
    sprite: '/mystic.png',
    unlocked: false,
    isEvolution: false
  },
  
  // Legendary Monsters
  {
    id: 'thornhorn',
    name: 'Thornhorn',
    description: 'A rugged mountain-dweller with armor-like hide and jagged green spikes. Its hooves crush stone effortlessly, and its back bristles with energy when threatened. Thornhorn is revered by forest tribes for its resilience.',
    rarity: 'legendary',
    levelRequired: 150,
    sprite: '/legendary.png',
    unlocked: false,
    isEvolution: false
  }
];

const initialState: AppState = {
  xp: 0,
  coins: 0,
  streak: 0,
  lastLogin: null,
  tasks: [],
  exams: [],
  notes: [],
  selectedBackground: 'default',
  customBackgrounds: [],
  showSettings: false,
  theme: 'light',
  monsters: monsterData,
  currentMonster: 'chicken-1',
  username: ''
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };
    case 'COMPLETE_TASK':
      const task = state.tasks.find(t => t.id === action.payload);
      if (task && !task.completed) {
        return {
          ...state,
          tasks: state.tasks.map(t =>
            t.id === action.payload ? { ...t, completed: true } : t
          ),
          xp: state.xp + 10,
          coins: state.coins + 5,
        };
      }
      return state;
    case 'ADD_EXAM':
      return {
        ...state,
        exams: [...state.exams, action.payload],
      };
    case 'DELETE_EXAM':
      return {
        ...state,
        exams: state.exams.filter(exam => exam.id !== action.payload),
      };
    case 'ADD_NOTE':
      return {
        ...state,
        notes: [...state.notes, action.payload],
      };
    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload.id ? action.payload : note
        ),
      };
    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter(note => note.id !== action.payload),
      };
    case 'UPDATE_STREAK':
      const today = new Date().toDateString();
      const lastLogin = state.lastLogin;
      
      if (lastLogin !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        
        if (lastLogin === yesterdayStr) {
          return {
            ...state,
            streak: state.streak + 1,
            lastLogin: today,
          };
        } else if (lastLogin !== today) {
          return {
            ...state,
            streak: 1,
            lastLogin: today,
          };
        }
      }
      return state;
    case 'SET_BACKGROUND':
      return {
        ...state,
        selectedBackground: action.payload,
      };
    case 'TOGGLE_SETTINGS':
      return {
        ...state,
        showSettings: !state.showSettings,
      };
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light',
      };
    case 'UNLOCK_MONSTER':
      return {
        ...state,
        monsters: state.monsters.map(monster =>
          monster.id === action.payload ? { ...monster, unlocked: true } : monster
        ),
      };
    case 'SET_CURRENT_MONSTER':
      return {
        ...state,
        currentMonster: action.payload,
      };
    case 'ADD_CUSTOM_BACKGROUND':
      return {
        ...state,
        customBackgrounds: [...state.customBackgrounds, action.payload],
      };
    case 'REMOVE_CUSTOM_BACKGROUND':
      return {
        ...state,
        customBackgrounds: state.customBackgrounds.filter(bg => bg !== action.payload),
      };
    case 'SET_USERNAME':
      return {
        ...state,
        username: action.payload
      };
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from storage on mount
  useEffect(() => {
    const savedState = storageManager.loadAppState();
    if (savedState) {
      dispatch({ type: 'LOAD_STATE', payload: savedState });
    }
    
    // Update streak on mount
    dispatch({ type: 'UPDATE_STREAK' });
  }, []);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  // Save state to storage whenever state changes
  useEffect(() => {
    storageManager.saveAppState(state);
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
