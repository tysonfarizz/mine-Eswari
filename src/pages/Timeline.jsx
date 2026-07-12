import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FiPlay, FiHeart, FiSearch, FiFilter, FiTrash2, FiCalendar } from 'react-icons/fi';

const emotionColors = {
  'Happy': '#f7c5a8', 'Missing You': '#c4a8f7', 'Love': '#f2a7b3',
  'Proud': '#a8f7c5', 'Thankful': '#f7e8a8', 'Anniversary': '#e8a87c', 'Special': '#a8d8f7',
};
const emotionEmojis = {
  'Happy': '😊', 'Missing You': '🥺', 'Love': '❤️',
  'Proud': '🥹', 'Thankful': '🙏', 'Anniversary': '💍', 'Special': '✨',
};

export default function Timeline() {
  const { memories, deleteMemory, playSong } = useApp();
  const [search, setSearch] = useState('');
  const [filterEmotion, setFilterEmotion] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  const filteredMemories = memories.filter(m => {
    const matchesSearch = search === '' || 
      m.song?.title?.toLowerCase().includes(search.toLowerCase()) ||
      m.lyricLine?.toLowerCase().includes(search.toLowerCase()) ||
      m.message?.toLowerCase().includes(search.toLowerCase());
    const matchesEmotion = filterEmotion === '' || m.emotion === filterEmotion;
    return matchesSearch && matchesEmotion && (m.unlocked !== false);
  });

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Delete this memory?')) deleteMemory(id);
  };

  return (
    <div className="min-h-screen pb-28 pt-20 px-4 relative z-10">
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold love-gradient">Our Timeline 📖</h1>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Every memory, every moment</p>
        </motion.div>

        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search memories..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:border-rose-pink transition-colors" />
          </div>
          <button onClick={() => setShowFilter(!showFilter)}
            className={`p-2.5 rounded-xl border transition-colors ${
              filterEmotion ? 'border-rose-pink bg-rose-pink/10 text-rose-pink' : 'border-gray-200 dark:border-gray-700 text-gray-400 bg-white/60 dark:bg-gray-800/60'
            }`}>
            <FiFilter size={18} />
          </button>
        </div>

        <AnimatePresence>
          {showFilter && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-4 overflow-hidden">
              <div className="flex flex-wrap gap-2 p-3 glass-card rounded-xl">
                <button onClick={() => setFilterEmotion('')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filterEmotion === '' ? 'bg-gradient-to-r from-rose-pink to-rose-gold text-white' : 'bg-white/60 dark:bg-gray-700/60 text-gray-500 dark:text-gray-400'}`}>All</button>
                {Object.keys(emotionEmojis).map(em => (
                  <button key={em} onClick={() => setFilterEmotion(em)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filterEmotion === em ? 'bg-gradient-to-r from-rose-pink to-rose-gold text-white' : 'bg-white/60 dark:bg-gray-700/60 text-gray-500 dark:text-gray-400'}`}>
                    {emotionEmojis[em]} {em}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredMemories.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
              <FiHeart className="text-gray-300 dark:text-gray-600" size={28} />
            </div>
            <p className="text-gray-400 dark:text-gray-500">No memories yet</p>
            <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">Create your first memory ❤️</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredMemories.map((memory, index) => {
              const date = new Date(memory.date);
              const dateStr = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
              return (
                <motion.div key={memory.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                  <Link to={`/memory/${memory.id}`}>
                    <div className="glass-card rounded-2xl p-4 cursor-pointer group shine-effect">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <FiCalendar className="text-rose-pink" size={14} />
                          <span className="text-xs text-gray-400 dark:text-gray-500">{dateStr}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: `${emotionColors[memory.emotion]}20`, color: emotionColors[memory.emotion] }}>
                            {emotionEmojis[memory.emotion]} {memory.emotion}
                          </span>
                          <button onClick={(e) => handleDelete(memory.id, e)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-full">
                            <FiTrash2 className="text-red-400" size={14} />
                          </button>
                        </div>
                      </div>
                      {memory.song && (
                        <div className="flex items-center gap-3 mb-3">
                          <img src={memory.song.thumbnail} alt="" className="w-14 h-10 rounded-xl object-cover ring-2 ring-rose-pink/20" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 truncate">{memory.song.title}</p>
                            <p className="text-xs text-gray-400">{memory.song.channel}</p>
                          </div>
                          <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); playSong(memory.song); }}
                            className="p-2.5 bg-gradient-to-br from-rose-pink/20 to-rose-gold/20 hover:from-rose-pink/30 hover:to-rose-gold/30 rounded-full transition-all">
                            <FiPlay className="text-rose-pink" size={16} />
                          </button>
                        </div>
                      )}
                      {memory.lyricLine && (
                        <p className="text-sm italic text-gray-500 dark:text-gray-400 mb-2 border-l-2 border-gradient-to-b from-rose-pink to-rose-gold pl-3" style={{ borderImage: 'linear-gradient(180deg, #f2a7b3, #e8a87c) 1' }}>
                          "{memory.lyricLine}"
                        </p>
                      )}
                      {memory.message && <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{memory.message}</p>}
                      {memory.image && <img src={memory.image} alt="" className="mt-3 rounded-xl w-full h-40 object-cover ring-1 ring-rose-pink/10" />}
                      {memory.isSecret && memory.unlocked && (
                        <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-rose-gold/10 to-rose-pink/10 text-rose-gold text-[10px] rounded-full border border-rose-gold/20">
                          🔓 Secret Memory
                        </div>
                      )}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}