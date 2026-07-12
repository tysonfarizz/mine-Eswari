import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FiSearch, FiMusic, FiPlay, FiImage, FiX, FiHeart, FiCheck } from 'react-icons/fi';

const emotions = [
  { label: 'Happy', emoji: '😊', color: '#f7c5a8' },
  { label: 'Missing You', emoji: '🥺', color: '#c4a8f7' },
  { label: 'Love', emoji: '❤️', color: '#f2a7b3' },
  { label: 'Proud', emoji: '🥹', color: '#a8f7c5' },
  { label: 'Thankful', emoji: '🙏', color: '#f7e8a8' },
  { label: 'Anniversary', emoji: '💍', color: '#e8a87c' },
  { label: 'Special', emoji: '✨', color: '#a8d8f7' },
];

const YOUTUBE_API_KEY = 'AIzaSyB_O_WW4reF6KqJj5TB5l3aBMSKq_yFRjA';

export default function CreateMemory() {
  const navigate = useNavigate();
  const { addMemory } = useApp();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [songQuery, setSongQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedSong, setSelectedSong] = useState(null);
  const [lyricLine, setLyricLine] = useState('');
  const [message, setMessage] = useState('');
  const [emotion, setEmotion] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSecret, setIsSecret] = useState(false);
  const [unlockDate, setUnlockDate] = useState('');
  const [searching, setSearching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const searchTimeout = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const searchSongs = async (query) => {
    if (!query.trim()) { setSearchResults([]); return; }
    setSearching(true);
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=5&key=${YOUTUBE_API_KEY}`
      );
      const data = await res.json();
      if (data.items) {
        setSearchResults(data.items.map(item => ({
          videoId: item.id.videoId,
          title: item.snippet.title,
          channel: item.snippet.channelTitle,
          thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url,
        })));
      }
    } catch (err) { console.error(err); }
    finally { setSearching(false); }
  };

  useEffect(() => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => searchSongs(songQuery), 500);
    return () => clearTimeout(searchTimeout.current);
  }, [songQuery]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSong || !lyricLine || !message || !emotion) return alert('Please fill in all required fields');
    setSaving(true);
    await addMemory({ date, song: selectedSong, lyricLine, message, emotion, image: imagePreview, isSecret, unlockDate: isSecret ? unlockDate : null, unlocked: !isSecret });
    setSaved(true);
    setTimeout(() => navigate('/timeline'), 2000);
    setSaving(false);
  };

  if (saved) {
    return (
      <div className="min-h-screen flex items-center justify-center pb-24 pt-20 px-4 relative z-10">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center">
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.5, repeat: Infinity }} className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-pink/20 to-rose-gold/20 flex items-center justify-center mx-auto mb-6">
            <FiHeart className="text-romance" size={36} />
          </motion.div>
          <h2 className="text-2xl font-bold love-gradient mb-2">Memory Saved! ❤️</h2>
          <p className="text-sm text-gray-400 dark:text-gray-500">Redirecting to timeline...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28 pt-20 px-4 relative z-10">
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold love-gradient">Create a Memory ✨</h1>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Save a beautiful moment for Eswari</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:border-rose-pink transition-colors" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative">
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Song Search 🎵</label>
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="text" value={songQuery} onChange={(e) => setSongQuery(e.target.value)} placeholder="Search any song..."
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:border-rose-pink transition-colors" />
            </div>
            <AnimatePresence>
              {searchResults.length > 0 && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="absolute z-20 w-full mt-2 glass-card rounded-xl overflow-hidden shadow-xl">
                  {searchResults.map(result => (
                    <button key={result.videoId} type="button" onClick={() => { setSelectedSong(result); setSearchResults([]); setSongQuery(result.title); }}
                      className={`w-full flex items-center gap-3 p-3 hover:bg-rose-pink/5 transition-colors ${selectedSong?.videoId === result.videoId ? 'bg-rose-pink/10' : ''}`}>
                      <img src={result.thumbnail} alt="" className="w-12 h-9 rounded-lg object-cover flex-shrink-0" />
                      <div className="text-left flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">{result.title}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{result.channel}</p>
                      </div>
                      <FiMusic className="text-rose-pink flex-shrink-0" size={16} />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
            {selectedSong && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className="mt-2 p-3 bg-gradient-to-r from-rose-pink/10 to-rose-gold/10 rounded-xl border border-rose-pink/30 flex items-center gap-3">
                <img src={selectedSong.thumbnail} alt="" className="w-12 h-9 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">{selectedSong.title}</p>
                  <p className="text-xs text-gray-400">{selectedSong.channel}</p>
                </div>
                <FiCheck className="text-rose-pink" size={18} />
              </motion.div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Favorite Lyric Line 📝</label>
            <textarea value={lyricLine} onChange={(e) => setLyricLine(e.target.value)} placeholder="Your favorite line from this song..." rows={2}
              className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:border-rose-pink transition-colors resize-none" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Why this song? 💌</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell Eswari why this song reminds you of her..." rows={3}
              className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:border-rose-pink transition-colors resize-none" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">How do you feel? 💕</label>
            <div className="grid grid-cols-4 gap-2">
              {emotions.map(em => (
                <button key={em.label} type="button" onClick={() => setEmotion(em.label)}
                  className={`p-3 rounded-xl border transition-all text-center ${
                    emotion === em.label
                      ? 'border-rose-pink bg-gradient-to-br from-rose-pink/20 to-rose-gold/10 shadow-md'
                      : 'border-gray-200 dark:border-gray-700 bg-white/40 dark:bg-gray-800/40 hover:bg-white/60 dark:hover:bg-gray-700/60'
                  }`}>
                  <span className="text-2xl block mb-1">{em.emoji}</span>
                  <span className={`text-[10px] ${emotion === em.label ? 'text-rose-pink font-semibold' : 'text-gray-500 dark:text-gray-400'}`}>{em.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Photo (optional) 📸</label>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" id="image-upload" />
            <label htmlFor="image-upload"
              className="flex items-center justify-center gap-2 w-full px-4 py-8 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 bg-white/40 dark:bg-gray-800/40 cursor-pointer hover:border-rose-pink transition-colors">
              {imagePreview ? (
                <div className="relative">
                  <img src={imagePreview} alt="Preview" className="max-h-32 rounded-lg" />
                  <button type="button" onClick={() => { setImage(null); setImagePreview(null); }} className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full"><FiX size={14} /></button>
                </div>
              ) : (
                <div className="text-center"><FiImage className="mx-auto text-gray-400 mb-2" size={32} /><p className="text-sm text-gray-400">Tap to add a photo</p></div>
              )}
            </label>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex items-center gap-3">
            <button type="button" onClick={() => setIsSecret(!isSecret)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                isSecret ? 'bg-gradient-to-r from-rose-gold/20 to-rose-pink/20 text-rose-gold border border-rose-gold/50' : 'bg-white/40 dark:bg-gray-800/40 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
              }`}>
              {isSecret ? '🔒 Secret Memory' : 'Make it a Secret Memory'}
            </button>
          </motion.div>

          <AnimatePresence>
            {isSecret && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Unlock Date 📅</label>
                <input type="date" value={unlockDate} onChange={(e) => setUnlockDate(e.target.value)}
                  min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:border-rose-gold transition-colors" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            type="submit" disabled={saving}
            className="premium-btn w-full flex items-center justify-center gap-2">
            {saving ? (
              <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" /><span>Saving...</span></>
            ) : (
              <><FiHeart size={18} /><span>Save Memory 💾</span></>
            )}
          </motion.button>
        </form>
      </div>
    </div>
  );
}