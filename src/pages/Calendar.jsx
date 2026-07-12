import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FiChevronLeft, FiChevronRight, FiHeart } from 'react-icons/fi';

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function Calendar() {
  const { memories } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const memoryDates = useMemo(() => {
    const dates = {};
    memories.forEach(m => { if (m.unlocked !== false) dates[m.date] = m; });
    return dates;
  }, [memories]);

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    days.push({ day: i, dateStr, memory: memoryDates[dateStr] });
  }

  const selectedMemory = selectedDate ? memoryDates[selectedDate] : null;

  return (
    <div className="min-h-screen pb-28 pt-20 px-4 relative z-10">
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold love-gradient">Calendar 📅</h1>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Our memories through time</p>
        </motion.div>

        <div className="glass-card rounded-2xl p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
              <FiChevronLeft className="text-gray-500 dark:text-gray-400" size={20} />
            </button>
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">{monthNames[month]} {year}</h2>
            <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
              <FiChevronRight className="text-gray-500 dark:text-gray-400" size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-xs text-gray-400 dark:text-gray-500 font-medium py-1">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => (
              <div key={index} className="aspect-square">
                {day ? (
                  <button onClick={() => setSelectedDate(day.dateStr)}
                    className={`w-full h-full rounded-xl text-sm font-medium transition-all relative ${
                      day.memory ? 'bg-gradient-to-br from-rose-pink/20 to-rose-gold/20 text-rose-pink hover:from-rose-pink/30 hover:to-rose-gold/30' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    } ${selectedDate === day.dateStr ? 'ring-2 ring-rose-pink shadow-lg' : ''}`}>
                    {day.day}
                    {day.memory && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gradient-to-r from-rose-pink to-rose-gold rounded-full" />}
                  </button>
                ) : <div />}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {selectedMemory && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
              <Link to={`/memory/${selectedMemory.id}`}>
                <div className="glass-card rounded-2xl p-4 hover:shadow-lg transition-all cursor-pointer shine-effect">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-pink/20 to-rose-gold/20 flex items-center justify-center">
                      <FiHeart className="text-romance" size={14} />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                      {new Date(selectedMemory.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  {selectedMemory.song && (
                    <div className="flex items-center gap-3 mb-2">
                      <img src={selectedMemory.song.thumbnail} alt="" className="w-10 h-7 rounded-lg object-cover ring-1 ring-rose-pink/20" />
                      <p className="text-sm text-gray-600 dark:text-gray-300 truncate">{selectedMemory.song.title}</p>
                    </div>
                  )}
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">"{selectedMemory.lyricLine}"</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Tap to view full memory ❤️</p>
                </div>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {!selectedMemory && selectedDate && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
            <p className="text-gray-400 dark:text-gray-500">No memory for this day</p>
            <Link to="/create" className="love-gradient text-sm hover:underline mt-1 inline-block font-medium">Create one ❤️</Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}