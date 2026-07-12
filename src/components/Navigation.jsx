import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FiHome, FiHeart, FiCalendar, FiClock, FiImage, FiMap, FiSun, FiMoon, FiMusic } from 'react-icons/fi';

const navItems = [
  { path: '/', icon: FiHome, label: 'Home', emoji: '🏠' },
  { path: '/create', icon: FiHeart, label: 'Create', emoji: '✨' },
  { path: '/timeline', icon: FiClock, label: 'Timeline', emoji: '⌛' },
  { path: '/calendar', icon: FiCalendar, label: 'Calendar', emoji: '🗓' },
  { path: '/journey', icon: FiMap, label: 'Journey', emoji: '🗺' },
  { path: '/gallery', icon: FiImage, label: 'Gallery', emoji: '🖼' },
];

export default function Navigation() {
  const location = useLocation();
  const { settings, toggleDarkMode, toggleMusic } = useApp();
  const dark = settings.darkMode;

  const topBarStyle = dark
    ? {
        background: 'rgba(13,5,16,0.85)',
        backdropFilter: 'blur(32px) saturate(180%)',
        WebkitBackdropFilter: 'blur(32px) saturate(180%)',
        borderBottom: '1px solid rgba(212,168,106,0.1)',
        boxShadow: '0 4px 30px rgba(0,0,0,0.4), 0 1px 0 rgba(212,168,106,0.06) inset',
      }
    : {
        background: 'rgba(255,255,255,0.72)',
        backdropFilter: 'blur(32px) saturate(180%)',
        WebkitBackdropFilter: 'blur(32px) saturate(180%)',
        borderBottom: '1px solid rgba(212,168,106,0.15)',
        boxShadow: '0 4px 24px rgba(168,52,82,0.06), 0 1px 0 rgba(255,255,255,0.8) inset',
      };

  const bottomNavStyle = dark
    ? {
        background: 'rgba(13,5,16,0.9)',
        backdropFilter: 'blur(32px) saturate(180%)',
        WebkitBackdropFilter: 'blur(32px) saturate(180%)',
        border: '1px solid rgba(212,168,106,0.1)',
        boxShadow: '0 -8px 40px rgba(0,0,0,0.4), 0 1px 0 rgba(212,168,106,0.06) inset',
      }
    : {
        background: 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(32px) saturate(180%)',
        WebkitBackdropFilter: 'blur(32px) saturate(180%)',
        border: '1px solid rgba(212,168,106,0.15)',
        boxShadow: '0 -8px 32px rgba(168,52,82,0.06), 0 -1px 0 rgba(255,255,255,0.9) inset',
      };

  return (
    <>
      {/* ── TOP BAR ── */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          zIndex: 50, padding: '10px 16px',
        }}
      >
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <div style={{ ...topBarStyle, borderRadius: 20, padding: '10px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            
            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: dark
                    ? 'linear-gradient(135deg, rgba(168,52,82,0.7), rgba(90,24,38,0.8))'
                    : 'linear-gradient(135deg, #e8798a, #d4a86a)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${dark ? 'rgba(212,168,106,0.25)' : 'rgba(255,255,255,0.5)'}`,
                  boxShadow: dark
                    ? '0 4px 16px rgba(168,52,82,0.3), 0 0 0 3px rgba(212,168,106,0.06)'
                    : '0 4px 16px rgba(232,121,138,0.3)',
                  fontSize: 16,
                }}
              >
                💕
              </motion.div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: 14,
                  background: dark
                    ? 'linear-gradient(135deg, #d4a86a, #f0d080, #e8798a)'
                    : 'linear-gradient(135deg, #a83452, #d4606e, #c8923a)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Fazith ❤️ Eswari
                </span>
                <span style={{
                  fontSize: 9,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: dark ? 'rgba(212,168,106,0.45)' : 'rgba(168,52,82,0.4)',
                  fontFamily: 'Inter, sans-serif',
                }}>
                  Love Capsule
                </span>
              </div>
            </Link>

            {/* Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={toggleMusic}
                style={{
                  padding: '7px 9px',
                  borderRadius: 12,
                  border: 'none',
                  cursor: 'pointer',
                  background: settings.musicEnabled
                    ? dark ? 'rgba(168,52,82,0.25)' : 'rgba(232,121,138,0.15)'
                    : 'transparent',
                  color: settings.musicEnabled
                    ? dark ? '#e8798a' : '#a83452'
                    : dark ? 'rgba(200,180,190,0.4)' : 'rgba(100,70,80,0.4)',
                  transition: 'all 0.3s ease',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: settings.musicEnabled
                    ? dark ? '0 0 16px rgba(168,52,82,0.2)' : '0 0 12px rgba(232,121,138,0.15)'
                    : 'none',
                }}
              >
                <FiMusic size={16} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={toggleDarkMode}
                style={{
                  padding: '7px 9px',
                  borderRadius: 12,
                  border: 'none',
                  cursor: 'pointer',
                  background: settings.darkMode
                    ? 'rgba(212,168,106,0.15)'
                    : 'transparent',
                  color: settings.darkMode ? '#d4a86a' : 'rgba(100,70,80,0.4)',
                  transition: 'all 0.3s ease',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: settings.darkMode ? '0 0 16px rgba(212,168,106,0.15)' : 'none',
                }}
              >
                {settings.darkMode ? <FiSun size={16} /> : <FiMoon size={16} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── BOTTOM NAVIGATION ── */}
      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
        style={{
          position: 'fixed', bottom: 0, left: 0, right: 0,
          zIndex: 50, padding: '0 12px 10px',
        }}
      >
        <div style={{ maxWidth: 520, margin: '0 auto' }}>
          <div style={{ ...bottomNavStyle, borderRadius: 24, padding: '6px 8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link key={item.path} to={item.path} style={{ textDecoration: 'none', flex: 1 }}>
                    <motion.div
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 2,
                        padding: '8px 4px',
                        borderRadius: 16,
                        cursor: 'pointer',
                        transition: 'all 0.35s cubic-bezier(0.23,1,0.32,1)',
                      }}
                    >
                      {/* Active indicator pill */}
                      {isActive && (
                        <motion.div
                          layoutId="navPill"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 16,
                            background: dark
                              ? 'linear-gradient(135deg, rgba(168,52,82,0.35), rgba(90,24,38,0.25))'
                              : 'linear-gradient(135deg, rgba(232,121,138,0.15), rgba(212,168,106,0.12))',
                            border: `1px solid ${dark ? 'rgba(212,168,106,0.2)' : 'rgba(232,121,138,0.25)'}`,
                          }}
                          transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                        />
                      )}

                      {/* Icon */}
                      <div style={{ position: 'relative', zIndex: 1 }}>
                        {isActive ? (
                          <motion.div
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            style={{
                              color: dark ? '#e8798a' : '#a83452',
                              filter: isActive ? (dark ? 'drop-shadow(0 0 6px rgba(232,121,138,0.5))' : 'drop-shadow(0 0 4px rgba(168,52,82,0.3))') : 'none',
                            }}
                          >
                            <Icon size={18} />
                          </motion.div>
                        ) : (
                          <Icon
                            size={18}
                            style={{ color: dark ? 'rgba(200,170,180,0.4)' : 'rgba(120,80,90,0.4)' }}
                          />
                        )}
                      </div>

                      {/* Label */}
                      <span style={{
                        fontSize: 9,
                        fontWeight: isActive ? 700 : 500,
                        letterSpacing: '0.04em',
                        fontFamily: 'Inter, sans-serif',
                        color: isActive
                          ? dark ? '#e8798a' : '#a83452'
                          : dark ? 'rgba(200,170,180,0.35)' : 'rgba(120,80,90,0.35)',
                        position: 'relative', zIndex: 1,
                        transition: 'color 0.3s ease',
                      }}>
                        {item.label}
                      </span>

                      {/* Active dot */}
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          style={{
                            position: 'absolute',
                            bottom: 4,
                            width: 3,
                            height: 3,
                            borderRadius: '50%',
                            background: dark
                              ? 'linear-gradient(135deg, #d4a86a, #e8798a)'
                              : 'linear-gradient(135deg, #a83452, #d4606e)',
                            boxShadow: dark
                              ? '0 0 6px rgba(212,168,106,0.6)'
                              : '0 0 4px rgba(168,52,82,0.5)',
                          }}
                        />
                      )}
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </motion.nav>
    </>
  );
}