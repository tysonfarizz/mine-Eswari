import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const LOVE_MESSAGES = [
  '"Every love story is beautiful — ours is my favorite."',
  '"You are my today and all of my tomorrows."',
  '"In a sea of people, my eyes will always search for you."',
];

export default function LoadingScreen() {
  const [show, setShow] = useState(true);
  const [msgIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const { settings } = useApp();
  const dark = settings.darkMode;

  useEffect(() => {
    let prog = 0;
    const interval = setInterval(() => {
      prog += 2;
      setProgress(Math.min(prog, 100));
      if (prog >= 100) clearInterval(interval);
    }, 48);
    const timer = setTimeout(() => setShow(false), 3200);
    return () => { clearTimeout(timer); clearInterval(interval); };
  }, []);

  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: 10 + Math.random() * 80,
    y: 10 + Math.random() * 80,
    size: 1.5 + Math.random() * 2.5,
    delay: Math.random() * 3,
    dur: 2 + Math.random() * 2,
  }));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            background: dark
              ? 'linear-gradient(165deg, #0d0510 0%, #100715 30%, #14091a 60%, #0d0510 100%)'
              : 'linear-gradient(165deg, #fff9f4 0%, #ffffff 40%, #fdf0f4 70%, #faf0e8 100%)',
          }}
        >
          {/* Cinematic orbs */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: '10%', left: '5%',
                width: 400, height: 400,
                borderRadius: '50%',
                background: dark
                  ? 'radial-gradient(circle, rgba(168,52,82,0.35) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(232,121,138,0.2) 0%, transparent 70%)',
                filter: 'blur(60px)',
              }}
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              style={{
                position: 'absolute',
                bottom: '15%', right: '5%',
                width: 350, height: 350,
                borderRadius: '50%',
                background: dark
                  ? 'radial-gradient(circle, rgba(212,168,106,0.25) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(212,168,106,0.2) 0%, transparent 70%)',
                filter: 'blur(60px)',
              }}
            />
          </div>

          {/* Star particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
              transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                background: dark ? 'rgba(212,168,106,0.8)' : 'rgba(168,52,82,0.4)',
              }}
            />
          ))}

          {/* Main content */}
          <div style={{ textAlign: 'center', padding: '0 24px', position: 'relative', zIndex: 2, maxWidth: 400 }}>
            {/* Heart icon with rings */}
            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ position: 'relative', display: 'inline-block', marginBottom: 32 }}
            >
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [1, 1 + i * 0.25], opacity: [0.4, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    inset: -(i * 16),
                    borderRadius: '50%',
                    border: `1px solid ${dark ? 'rgba(212,168,106,0.3)' : 'rgba(168,52,82,0.2)'}`,
                  }}
                />
              ))}
              <div style={{
                width: 90,
                height: 90,
                borderRadius: '50%',
                background: dark
                  ? 'linear-gradient(135deg, rgba(168,52,82,0.8), rgba(90,24,38,0.9))'
                  : 'linear-gradient(135deg, rgba(232,121,138,0.3), rgba(212,168,106,0.2))',
                border: `1px solid ${dark ? 'rgba(212,168,106,0.3)' : 'rgba(232,121,138,0.4)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 42,
                boxShadow: dark
                  ? '0 0 40px rgba(168,52,82,0.4), 0 0 80px rgba(212,168,106,0.1)'
                  : '0 0 30px rgba(232,121,138,0.25)',
              }}>
                💕
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div style={{
                fontSize: 11,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: dark ? 'rgba(212,168,106,0.6)' : 'rgba(168,52,82,0.5)',
                marginBottom: 10,
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
              }}>
                Love Capsule
              </div>
              <h1 style={{
                fontSize: 'clamp(28px, 6vw, 42px)',
                fontWeight: 700,
                fontFamily: "'Playfair Display', Georgia, serif",
                background: dark
                  ? 'linear-gradient(135deg, #d4a86a 0%, #f0d080 35%, #e8798a 65%, #a83452 100%)'
                  : 'linear-gradient(135deg, #a83452 0%, #d4606e 35%, #d4a86a 65%, #c8923a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: 6,
                lineHeight: 1.2,
              }}>
                Fazith ❤️ Eswari
              </h1>
            </motion.div>

            {/* Gold divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
              style={{
                height: 1,
                background: dark
                  ? 'linear-gradient(90deg, transparent, rgba(212,168,106,0.5), rgba(232,121,138,0.3), rgba(212,168,106,0.5), transparent)'
                  : 'linear-gradient(90deg, transparent, rgba(168,52,82,0.3), rgba(212,168,106,0.4), rgba(168,52,82,0.3), transparent)',
                margin: '20px auto',
                maxWidth: 260,
              }}
            />

            {/* Quote */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              style={{
                color: dark ? 'rgba(220,200,200,0.5)' : 'rgba(100,60,70,0.55)',
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 15,
                lineHeight: 1.8,
                marginBottom: 36,
              }}
            >
              {LOVE_MESSAGES[msgIdx]}
            </motion.p>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <div style={{
                width: 200,
                height: 2,
                background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)',
                borderRadius: 2,
                margin: '0 auto 10px',
                overflow: 'hidden',
              }}>
                <motion.div
                  style={{
                    height: '100%',
                    background: dark
                      ? 'linear-gradient(90deg, #a83452, #d4a86a)'
                      : 'linear-gradient(90deg, #a83452, #d4a86a)',
                    borderRadius: 2,
                    width: `${progress}%`,
                  }}
                />
              </div>
              <p style={{
                fontSize: 10,
                letterSpacing: '0.15em',
                color: dark ? 'rgba(212,168,106,0.35)' : 'rgba(168,52,82,0.3)',
                textTransform: 'uppercase',
                fontFamily: 'Inter, sans-serif',
              }}>
                Opening your love story...
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}