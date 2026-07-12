import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FiX } from 'react-icons/fi';

export default function YouTubePlayer() {
  const { showPlayer, playingSong, closePlayer, settings } = useApp();
  const dark = settings.darkMode;

  return (
    <AnimatePresence>
      {showPlayer && playingSong && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: '16px',
          }}
        >
          <div style={{ maxWidth: '672px', margin: '0 auto' }}>
            <div style={{
              background: dark ? 'rgba(30, 20, 40, 0.95)' : 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.5)' : '0 10px 40px rgba(242,167,179,0.2)',
              border: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(242,167,179,0.3)',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                borderBottom: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {playingSong.thumbnail && (
                    <img
                      src={playingSong.thumbnail}
                      alt=""
                      style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }}
                    />
                  )}
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: dark ? '#fff' : '#333', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {playingSong.title}
                    </p>
                    {playingSong.channel && (
                      <p style={{ fontSize: '11px', color: dark ? '#999' : '#777', marginTop: '2px' }}>{playingSong.channel}</p>
                    )}
                  </div>
                </div>
                <button
                  onClick={closePlayer}
                  style={{
                    padding: '8px',
                    borderRadius: '50%',
                    border: 'none',
                    background: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                    cursor: 'pointer',
                    display: 'flex',
                  }}
                >
                  <FiX color={dark ? "#ddd" : "#555"} size={20} />
                </button>
              </div>
              <div style={{ aspectRatio: '16/9', background: '#000' }}>
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${playingSong.videoId}?autoplay=1&rel=0${playingSong.startTime ? `&start=${playingSong.startTime}` : ''}`}
                  title={playingSong.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ border: 'none' }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}