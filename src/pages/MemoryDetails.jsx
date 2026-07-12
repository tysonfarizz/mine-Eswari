import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import ShareExport from '../components/ShareExport';
import { FiPlay, FiHeart, FiArrowLeft, FiCalendar } from 'react-icons/fi';

const emotionEmojis = {
  'Happy': '😊', 'Missing You': '🥺', 'Love': '❤️',
  'Proud': '🥹', 'Thankful': '🙏', 'Anniversary': '💍', 'Special': '✨',
};
const emotionColors = {
  'Happy': '#f7c5a8', 'Missing You': '#c4a8f7', 'Love': '#f2a7b3',
  'Proud': '#a8f7c5', 'Thankful': '#f7e8a8', 'Anniversary': '#e8a87c', 'Special': '#a8d8f7',
};

export default function MemoryDetails() {
  const { id } = useParams();
  const { memories, playSong } = useApp();
  const memory = memories.find(m => m.id === id);

  if (!memory) {
    return (
      <div className="min-h-screen flex items-center justify-center pb-24 pt-20 px-4 relative z-10">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
            <FiHeart className="text-gray-300" size={36} />
          </div>
          <h2 className="text-xl font-bold text-gray-500 mb-2">Memory not found</h2>
          <Link to="/timeline" className="love-gradient hover:underline text-sm font-medium">Back to timeline</Link>
        </div>
      </div>
    );
  }

  const date = new Date(memory.date);
  const dateStr = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="min-h-screen pb-28 pt-20 px-4 relative z-10">
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-4 flex items-center justify-between">
          <Link to="/timeline" className="inline-flex items-center gap-2 text-gray-400 hover:text-rose-pink transition-colors">
            <FiArrowLeft size={18} /><span className="text-sm">Back</span>
          </Link>
          <ShareExport memory={memory} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div id={`memory-${memory.id}`} className="glass-card rounded-3xl p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <FiCalendar className="text-rose-pink" size={16} />
                <span className="text-sm text-gray-500 dark:text-gray-400">{dateStr}</span>
              </div>
              <span className="text-2xl">{emotionEmojis[memory.emotion]}</span>
            </div>

            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-pink/20 to-rose-gold/20 flex items-center justify-center mx-auto mb-6">
              <FiHeart className="text-romance" size={28} />
            </motion.div>

            {memory.song && (
              <div className="mb-6">
                <div className="relative rounded-2xl overflow-hidden mb-3">
                  <img src={memory.song.thumbnail} alt="" className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-semibold text-lg truncate drop-shadow-lg">{memory.song.title}</p>
                    <p className="text-white/80 text-sm">{memory.song.channel}</p>
                  </div>
                  <button onClick={() => playSong(memory.song)}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 bg-white/25 backdrop-blur-md rounded-full hover:bg-white/35 transition-all shadow-xl">
                    <FiPlay className="text-white" size={28} />
                  </button>
                </div>
              </div>
            )}

            {memory.lyricLine && (
              <div className="mb-6 p-4 bg-gradient-to-r from-rose-pink/5 to-rose-gold/5 rounded-2xl border border-rose-pink/10">
                <p className="text-xs text-rose-pink font-medium mb-2">Favorite Lyric Line</p>
                <p className="text-lg italic text-gray-600 dark:text-gray-300 leading-relaxed font-serif">"{memory.lyricLine}"</p>
              </div>
            )}

            {memory.message && (
              <div className="mb-6">
                <p className="text-xs text-gray-400 dark:text-gray-500 font-medium mb-2">Why this song?</p>
                <p className="text-base text-gray-700 dark:text-gray-200 leading-relaxed whitespace-pre-wrap">{memory.message}</p>
              </div>
            )}

            {memory.image && <img src={memory.image} alt="" className="w-full rounded-2xl object-cover max-h-96 ring-1 ring-rose-pink/10 mb-6" />}

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 dark:text-gray-500">Mood:</span>
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: `${emotionColors[memory.emotion]}20`, color: emotionColors[memory.emotion] }}>
                {emotionEmojis[memory.emotion]} {memory.emotion}
              </span>
            </div>

            {memory.isSecret && memory.unlocked && (
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-gold/10 to-rose-pink/10 text-rose-gold rounded-xl border border-rose-gold/30">
                <span>🔓</span><span className="text-sm font-medium">Secret Memory Unlocked</span>
              </div>
            )}
          </div>
        </motion.div>

        {memory.song && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="mt-4 glass-card rounded-2xl overflow-hidden">
            <div className="p-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-rose-pink/5 to-rose-gold/5">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">🎵 Now Playing</p>
            </div>
            <div className="aspect-video bg-black">
              <iframe width="100%" height="100%"
                src={`https://www.youtube.com/embed/${memory.song.videoId}?autoplay=0&rel=0`}
                title={memory.song.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen className="w-full h-full" />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}