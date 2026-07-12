import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { FiHeart, FiClock, FiCalendar, FiPlusCircle, FiMapPin, FiStar } from 'react-icons/fi';

const LOVE_QUOTES = [
  "Every song has a memory. Every memory has you.",
  "You are my home, my heart, my forever.",
  "With you, every moment becomes a treasure.",
];

export default function Home() {
  const { getDaysTogether, getMonthsTogether, getYearsTogether, memories, settings } = useApp();
  const dark = settings.darkMode;
  const [greeting, setGreeting] = useState('');
  const [stage, setStage] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  useEffect(() => {
    const hour = today.getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else if (hour < 21) setGreeting('Good Evening');
    else setGreeting('Good Night');

    const timers = [1, 2, 3, 4].map((t, i) => setTimeout(() => setStage(i + 1), t * 500));
    const quoteTimer = setInterval(() => setQuoteIdx(p => (p + 1) % LOVE_QUOTES.length), 5000);
    return () => { timers.forEach(clearTimeout); clearInterval(quoteTimer); };
  }, []);

  const todayMemory = memories.find(m => m.date === today.toISOString().split('T')[0]);
  const days = getDaysTogether();
  const months = getMonthsTogether();
  const years = getYearsTogether();

  /* ─── shared card style ─── */
  const cardStyle = {
    background: dark ? 'rgba(16,6,12,0.65)' : 'rgba(255,255,255,0.45)',
    backdropFilter: 'blur(28px)',
    WebkitBackdropFilter: 'blur(28px)',
    border: `1px solid ${dark ? 'rgba(212,168,106,0.14)' : 'rgba(212,168,106,0.18)'}`,
    borderRadius: 24,
    boxShadow: dark
      ? '0 8px 40px rgba(0,0,0,0.45)'
      : '0 4px 24px rgba(168,52,82,0.07)',
  };

  const counterStyle = {
    background: dark ? 'rgba(13,5,16,0.7)' : 'rgba(255,255,255,0.4)',
    backdropFilter: 'blur(28px)',
    WebkitBackdropFilter: 'blur(28px)',
    border: `1px solid ${dark ? 'rgba(212,168,106,0.15)' : 'rgba(212,168,106,0.2)'}`,
    borderRadius: 20,
    padding: '20px 0',
    boxShadow: dark
      ? '0 8px 40px rgba(0,0,0,0.4)'
      : '0 4px 24px rgba(168,52,82,0.07)',
  };

  /* gradient text class selector */
  const gText = dark ? 'grad-dark' : 'grad-light';
  const gName = dark ? 'grad-name-dark' : 'grad-name-light';

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 100, paddingTop: 80, paddingLeft: 16, paddingRight: 16, position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: 480, margin: '0 auto' }}>

        {/* ── GREETING BAR ── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          style={{ ...cardStyle, padding: '10px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <div>
            <p style={{
              fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
              color: dark ? 'rgba(200,170,180,0.4)' : 'rgba(120,80,90,0.4)',
              fontFamily: 'Inter, sans-serif', marginBottom: 2,
            }}>
              {dateStr}
            </p>
            <p style={{
              fontSize: 14, fontWeight: 600,
              color: dark ? 'rgba(240,210,220,0.85)' : 'rgba(80,40,50,0.85)',
              fontFamily: 'Inter, sans-serif',
            }}>
              {greeting}, Pannu 🌹
            </p>
          </div>
          <motion.div
            animate={{ scale: [1, 1.15, 1], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: 42, height: 42, borderRadius: '50%',
              background: dark
                ? 'linear-gradient(135deg, rgba(168,52,82,0.6), rgba(90,24,38,0.7))'
                : 'linear-gradient(135deg, #e8798a, #d4a86a)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
              boxShadow: dark ? '0 4px 16px rgba(168,52,82,0.3)' : '0 4px 16px rgba(232,121,138,0.3)',
              border: `1px solid ${dark ? 'rgba(212,168,106,0.2)' : 'rgba(255,255,255,0.5)'}`,
            }}
          >
            💖
          </motion.div>
        </motion.div>

        {/* ── HERO CARD ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          style={{ position: 'relative', marginBottom: 24 }}
        >
          {/* Background orbs */}
          <div style={{
            position: 'absolute', top: -40, left: -20, width: 200, height: 200,
            borderRadius: '50%',
            background: dark ? 'radial-gradient(circle, rgba(168,52,82,0.25) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(232,121,138,0.18) 0%, transparent 70%)',
            filter: 'blur(40px)', pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: -30, right: -20, width: 180, height: 180,
            borderRadius: '50%',
            background: dark ? 'radial-gradient(circle, rgba(212,168,106,0.18) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(212,168,106,0.14) 0%, transparent 70%)',
            filter: 'blur(40px)', pointerEvents: 'none',
          }} />

          <div style={{ ...cardStyle, padding: '36px 28px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>

            {/* Corner sparkle dots */}
            {[
              { top: 14, left: 14 },
              { top: 14, right: 20 },
              { bottom: 14, left: 20 },
              { bottom: 14, right: 14 },
            ].map((pos, i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.7, 1.4, 0.7] }}
                transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.55 }}
                style={{
                  position: 'absolute', ...pos,
                  width: 4, height: 4, borderRadius: '50%',
                  background: dark ? 'rgba(212,168,106,0.7)' : 'rgba(168,52,82,0.45)',
                }}
              />
            ))}

            {/* Heart with pulse ring */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ display: 'inline-block', marginBottom: 24, position: 'relative' }}
            >
              <motion.div
                animate={{ scale: [1, 1.6], opacity: [0.4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                style={{
                  position: 'absolute', inset: -14, borderRadius: '50%',
                  border: `1px solid ${dark ? 'rgba(212,168,106,0.35)' : 'rgba(232,121,138,0.35)'}`,
                }}
              />
              <span style={{ fontSize: 56, filter: 'drop-shadow(0 4px 14px rgba(168,52,82,0.3))' }}>💕</span>
            </motion.div>

            {/* ✅ FIXED: use className instead of inline clip */}
            <h1
              className={`font-playfair ${gText}`}
              style={{ fontSize: 'clamp(26px, 6vw, 38px)', fontWeight: 700, lineHeight: 1.2, marginBottom: 18 }}
            >
              Fazith ❤️ Eswari
            </h1>

            {/* Divider */}
            <div style={{
              height: 1,
              background: dark
                ? 'linear-gradient(90deg, transparent, rgba(212,168,106,0.45), rgba(232,121,138,0.2), rgba(212,168,106,0.45), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(168,52,82,0.25), rgba(212,168,106,0.3), rgba(168,52,82,0.25), transparent)',
              margin: '0 20px 18px',
            }} />

            {/* Rotating quote */}
            <AnimatePresence mode="wait">
              <motion.p
                key={quoteIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6 }}
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic', fontWeight: 300,
                  fontSize: 15, lineHeight: 1.8,
                  color: dark ? 'rgba(220,190,200,0.6)' : 'rgba(90,40,55,0.58)',
                  padding: '0 16px',
                }}
              >
                "{LOVE_QUOTES[quoteIdx]}"
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ── LOVE COUNTER ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          style={{ ...counterStyle, marginBottom: 20 }}
        >
          <p style={{
            fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase',
            color: dark ? 'rgba(212,168,106,0.45)' : 'rgba(168,52,82,0.4)',
            fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: 16,
          }}>
            ✦ Our Love Journey ✦
          </p>

          <div style={{ display: 'flex', alignItems: 'stretch' }}>
            {[
              { value: days, label: 'Days Together', emoji: '🌹' },
              { value: months, label: 'Months', emoji: '🌙' },
              { value: years, label: 'Years', emoji: '⭐' },
            ].map((item, idx) => (
              <div key={idx} style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1 + idx * 0.15, type: 'spring', stiffness: 200 }}
                  style={{ flex: 1, textAlign: 'center' }}
                >
                  <span style={{ fontSize: 20, display: 'block', marginBottom: 6 }}>{item.emoji}</span>

                  {/* ✅ FIXED: use className for gradient text */}
                  <p
                    className={`font-playfair ${gName}`}
                    style={{ fontSize: 'clamp(28px, 6vw, 40px)', fontWeight: 700, lineHeight: 1, marginBottom: 6 }}
                  >
                    {item.value}
                  </p>

                  <p style={{
                    fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: dark ? 'rgba(200,170,180,0.4)' : 'rgba(120,80,90,0.4)',
                    fontFamily: 'Inter, sans-serif',
                  }}>
                    {item.label}
                  </p>
                </motion.div>

                {/* Separator */}
                {idx < 2 && (
                  <div style={{
                    width: 1, alignSelf: 'stretch', minHeight: 60,
                    background: dark
                      ? 'linear-gradient(to bottom, transparent, rgba(212,168,106,0.2), transparent)'
                      : 'linear-gradient(to bottom, transparent, rgba(168,52,82,0.15), transparent)',
                  }} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── QUICK ACTIONS ── */}
        <AnimatePresence>
          {stage >= 3 && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              {/* Today Memory / Create CTA */}
              {todayMemory ? (
                <Link to={`/memory/${todayMemory.id}`} style={{ textDecoration: 'none' }}>
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    whileHover={{ scale: 1.02, y: -3 }}
                    style={{
                      background: dark
                        ? 'linear-gradient(135deg, rgba(168,52,82,0.5), rgba(90,24,38,0.6))'
                        : 'linear-gradient(135deg, rgba(232,121,138,0.18), rgba(212,168,106,0.12))',
                      backdropFilter: 'blur(24px)',
                      WebkitBackdropFilter: 'blur(24px)',
                      border: `1px solid ${dark ? 'rgba(212,168,106,0.2)' : 'rgba(232,121,138,0.28)'}`,
                      borderRadius: 20,
                      padding: '18px 22px',
                      cursor: 'pointer', textAlign: 'center',
                      boxShadow: dark ? '0 8px 32px rgba(168,52,82,0.2)' : '0 4px 20px rgba(232,121,138,0.1)',
                    }}
                  >
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ display: 'inline-block', marginBottom: 6 }}>
                      <FiHeart size={22} color={dark ? '#e8798a' : '#a83452'} />
                    </motion.div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: dark ? 'rgba(240,210,220,0.9)' : 'rgba(80,30,45,0.9)', fontFamily: 'Inter, sans-serif', marginBottom: 4 }}>
                      Today's Memory ✨
                    </p>
                    <p style={{ fontSize: 11, color: dark ? 'rgba(200,170,180,0.45)' : 'rgba(120,80,90,0.45)', fontFamily: 'Inter, sans-serif' }}>
                      Tap to relive this beautiful moment
                    </p>
                  </motion.div>
                </Link>
              ) : (
                <Link to="/create" style={{ textDecoration: 'none' }}>
                  <motion.button
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    whileHover={{ scale: 1.03, y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      width: '100%',
                      background: dark
                        ? 'linear-gradient(135deg, #a83452 0%, #7b1640 60%, #5a1826 100%)'
                        : 'linear-gradient(135deg, #e8798a 0%, #a83452 50%, #7b1640 100%)',
                      color: 'white',
                      border: 'none', borderRadius: 20,
                      padding: '18px 28px', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                      fontSize: 14, fontWeight: 600, letterSpacing: '0.04em',
                      fontFamily: 'Inter, sans-serif',
                      boxShadow: dark
                        ? '0 8px 32px rgba(168,52,82,0.4), 0 1px 0 rgba(255,255,255,0.1) inset'
                        : '0 8px 28px rgba(168,52,82,0.32), 0 1px 0 rgba(255,255,255,0.15) inset',
                    }}
                  >
                    <FiPlusCircle size={20} />
                    <span>Create Today's Memory</span>
                    <span style={{ fontSize: 16 }}>💝</span>
                  </motion.button>
                </Link>
              )}

              {/* Grid quick nav */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { path: '/timeline', icon: FiClock,    label: 'Timeline',    sub: 'Our memories',   emoji: '⌛' },
                  { path: '/journey',  icon: FiMapPin,   label: 'Our Journey', sub: 'From the start', emoji: '🗺' },
                  { path: '/gallery',  icon: FiStar,     label: 'Gallery',     sub: 'Beautiful moments', emoji: '🖼' },
                  { path: '/calendar', icon: FiCalendar, label: 'Calendar',    sub: 'Mark the dates', emoji: '🗓' },
                ].map((item) => (
                  <Link key={item.path} to={item.path} style={{ textDecoration: 'none' }}>
                    <motion.div
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                      whileHover={{ scale: 1.04, y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      style={{ ...cardStyle, padding: '18px 14px', textAlign: 'center', cursor: 'pointer' }}
                    >
                      <span style={{ fontSize: 24, display: 'block', marginBottom: 8 }}>{item.emoji}</span>
                      <p style={{ fontSize: 12, fontWeight: 600, color: dark ? 'rgba(230,200,210,0.88)' : 'rgba(70,30,40,0.88)', fontFamily: 'Inter, sans-serif', marginBottom: 3 }}>
                        {item.label}
                      </p>
                      <p style={{ fontSize: 10, color: dark ? 'rgba(200,170,180,0.38)' : 'rgba(120,80,90,0.38)', fontFamily: 'Inter, sans-serif' }}>
                        {item.sub}
                      </p>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── BOTTOM QUOTE ── */}
        {stage >= 4 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ textAlign: 'center', marginTop: 32 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: dark ? 'rgba(13,5,16,0.5)' : 'rgba(255,255,255,0.55)',
              backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
              border: `1px solid ${dark ? 'rgba(212,168,106,0.1)' : 'rgba(212,168,106,0.16)'}`,
              borderRadius: 40, padding: '8px 20px',
            }}>
              <span style={{ fontSize: 10, color: dark ? 'rgba(212,168,106,0.4)' : 'rgba(168,52,82,0.3)' }}>✦</span>
              <span style={{
                fontSize: 11,
                color: dark ? 'rgba(200,170,180,0.45)' : 'rgba(100,60,70,0.45)',
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: 'italic',
              }}>
                Made with endless love, forever and always.
              </span>
              <span style={{ fontSize: 10, color: dark ? 'rgba(212,168,106,0.4)' : 'rgba(168,52,82,0.3)' }}>✦</span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}