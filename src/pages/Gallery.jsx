import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FiX, FiHeart, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Gallery() {
  const { memories } = useApp();
  const [selectedIndex, setSelectedIndex] = useState(null);

  const images = useMemo(() => {
    return memories.filter(m => m.image && m.unlocked !== false).map(m => ({
      id: m.id, src: m.image, date: m.date, song: m.song?.title, emotion: m.emotion,
    }));
  }, [memories]);

  return (
    <div className="min-h-screen pb-28 pt-20 px-4 relative z-10">
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold love-gradient">Gallery 📸</h1>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Our beautiful moments in pictures</p>
        </motion.div>

        {images.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
              <FiHeart className="text-gray-300 dark:text-gray-600" size={28} />
            </div>
            <p className="text-gray-400 dark:text-gray-500">No photos yet</p>
            <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">Add photos when creating memories 📸</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {images.map((image, index) => (
              <motion.div key={image.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.05 }}
                className="relative group cursor-pointer" onClick={() => setSelectedIndex(index)}>
                <div className="aspect-square rounded-2xl overflow-hidden ring-1 ring-rose-pink/10">
                  <img src={image.src} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-xs truncate font-medium">
                      {new Date(image.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                    {image.song && <p className="text-white/70 text-[10px] truncate">🎵 {image.song}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center" onClick={() => setSelectedIndex(null)}>
            <button onClick={(e) => { e.stopPropagation(); setSelectedIndex(null); }}
              className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors z-10">
              <FiX className="text-white" size={24} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setSelectedIndex(prev => prev > 0 ? prev - 1 : images.length - 1); }}
              className="absolute left-4 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors z-10">
              <FiChevronLeft className="text-white" size={24} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setSelectedIndex(prev => prev < images.length - 1 ? prev + 1 : 0); }}
              className="absolute right-4 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors z-10">
              <FiChevronRight className="text-white" size={24} />
            </button>
            <motion.div key={selectedIndex} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-2xl max-h-[80vh] mx-4" onClick={(e) => e.stopPropagation()}>
              <img src={images[selectedIndex]?.src} alt="" className="w-full h-full object-contain rounded-2xl" />
              <div className="text-center mt-4">
                <p className="text-white text-sm font-medium">
                  {new Date(images[selectedIndex]?.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
                {images[selectedIndex]?.song && <p className="text-white/60 text-xs mt-1">🎵 {images[selectedIndex]?.song}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}