import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext();

const STORAGE_KEY = 'love-capsule-memories';
const SETTINGS_KEY = 'love-capsule-settings';
const JOURNEY_KEY = 'love-capsule-journey-v2';

const defaultJourney = [
  { id: 1, title: 'Our Story Began 💬', date: '2025-09-10', description: 'The moment our journey started — the day that changed everything.', icon: '💬', unlocked: true },
  { id: 2, title: 'First Smile 😊', date: '2025-09-15', description: 'That smile that made my heart skip a beat.', icon: '😊', unlocked: true },
  { id: 3, title: 'First Photo Together 📸', date: '2025-10-01', description: 'Our first picture — a memory frozen in time.', icon: '📸', unlocked: true },
  { id: 4, title: 'First Gift 🎁', date: '2025-11-01', description: 'A small gift, but every bit of it was from the heart.', icon: '🎁', unlocked: true },
  { id: 5, title: 'Fell in Love 💕', date: '2025-12-25', description: 'The moment I knew — you were the one.', icon: '💕', unlocked: true },
  { id: 6, title: 'Marriage 💒', date: '2027-05-30', description: 'The most beautiful day of my life. I married my best friend, my Eswari.', icon: '💒', unlocked: false },
  { id: 7, title: 'First Anniversary 🥂', date: '2028-05-30', description: 'One year of forever together — and many more to come.', icon: '🥂', unlocked: false },
  { id: 8, title: 'Our Future Dreams ✨', date: '2030-01-01', description: 'Building our beautiful life together, one dream at a time.', icon: '✨', unlocked: false },
];

export function AppProvider({ children }) {
  const [memories, setMemories] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [journey, setJourney] = useState(() => {
    try {
      const saved = localStorage.getItem(JOURNEY_KEY);
      return saved ? JSON.parse(saved) : defaultJourney;
    } catch {
      return defaultJourney;
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? JSON.parse(saved) : {
        darkMode: false,
        musicEnabled: false,
      };
    } catch {
      return { darkMode: false, musicEnabled: false };
    }
  });

  const [selectedMemory, setSelectedMemory] = useState(null);
  const [playingSong, setPlayingSong] = useState(null);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem(JOURNEY_KEY, JSON.stringify(journey));
  }, [journey]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  const addMemory = useCallback((memory) => {
    const newMemory = {
      ...memory,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setMemories(prev => [newMemory, ...prev]);
    return newMemory;
  }, []);

  const deleteMemory = useCallback((id) => {
    setMemories(prev => prev.filter(m => m.id !== id));
  }, []);

  const getMemoryByDate = useCallback((date) => {
    return memories.find(m => m.date === date);
  }, [memories]);

  const getMemoriesByMonth = useCallback((year, month) => {
    return memories.filter(m => {
      const d = new Date(m.date);
      return d.getFullYear() === year && d.getMonth() === month;
    });
  }, [memories]);

  const toggleDarkMode = useCallback(() => {
    setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const toggleMusic = useCallback(() => {
    setSettings(prev => ({ ...prev, musicEnabled: !prev.musicEnabled }));
  }, []);

  const playSong = useCallback((song) => {
    setPlayingSong(song);
    setShowPlayer(true);
  }, []);

  const closePlayer = useCallback(() => {
    setShowPlayer(false);
    setPlayingSong(null);
  }, []);

  const updateJourney = useCallback((id, updates) => {
    setJourney(prev => prev.map(j => j.id === id ? { ...j, ...updates } : j));
  }, []);

  // Journey started: September 10, 2025 | Married: May 30, 2027
  const RELATIONSHIP_START = '2025-09-10';

  const getDaysTogether = useCallback(() => {
    const start = new Date(RELATIONSHIP_START);
    const now = new Date();
    const diff = now.getTime() - start.getTime();
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  }, []);

  const getMonthsTogether = useCallback(() => {
    const start = new Date(RELATIONSHIP_START);
    const now = new Date();
    let months = (now.getFullYear() - start.getFullYear()) * 12;
    months += now.getMonth() - start.getMonth();
    return Math.max(0, months);
  }, []);

  const getYearsTogether = useCallback(() => {
    const start = new Date(RELATIONSHIP_START);
    const now = new Date();
    let years = now.getFullYear() - start.getFullYear();
    const monthDiff = now.getMonth() - start.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < start.getDate())) {
      years--;
    }
    return Math.max(0, years);
  }, []);

  const value = {
    memories,
    addMemory,
    deleteMemory,
    getMemoryByDate,
    getMemoriesByMonth,
    selectedMemory,
    setSelectedMemory,
    playingSong,
    showPlayer,
    playSong,
    closePlayer,
    settings,
    toggleDarkMode,
    toggleMusic,
    journey,
    updateJourney,
    getDaysTogether,
    getMonthsTogether,
    getYearsTogether,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}