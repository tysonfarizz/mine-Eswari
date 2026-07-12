import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { settings } = useApp();
  const dark = settings.darkMode;

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{
        textAlign: 'center',
        paddingBottom: 110,
        paddingTop: 40,
        paddingLeft: 20,
        paddingRight: 20,
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        {/* Divider */}
        <div style={{
          height: 1,
          background: dark
            ? 'linear-gradient(90deg, transparent, rgba(212,168,106,0.2), rgba(168,52,82,0.15), rgba(212,168,106,0.2), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(168,52,82,0.15), rgba(212,168,106,0.2), rgba(168,52,82,0.15), transparent)',
          marginBottom: 32,
        }} />

        {/* Heart */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 60, height: 60, borderRadius: '50%',
            background: dark
              ? 'linear-gradient(135deg, rgba(168,52,82,0.35), rgba(90,24,38,0.4))'
              : 'linear-gradient(135deg, rgba(232,121,138,0.18), rgba(212,168,106,0.15))',
            border: `1px solid ${dark ? 'rgba(212,168,106,0.15)' : 'rgba(232,121,138,0.25)'}`,
            marginBottom: 20,
            boxShadow: dark
              ? '0 0 30px rgba(168,52,82,0.15), 0 0 60px rgba(212,168,106,0.05)'
              : '0 0 20px rgba(232,121,138,0.1)',
            fontSize: 26,
          }}
        >
          ❤️
        </motion.div>

        {/* Made with love text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p style={{
            fontSize: 13,
            color: dark ? 'rgba(200,170,180,0.45)' : 'rgba(100,60,70,0.45)',
            fontFamily: 'Inter, sans-serif',
            marginBottom: 4,
          }}>
            Made with{' '}
            <span style={{ color: dark ? '#e8798a' : '#a83452', fontSize: 14 }}>❤️</span>
            {' '}by{' '}
            <span style={{
              fontWeight: 600,
              color: dark ? 'rgba(230,200,210,0.65)' : 'rgba(80,30,45,0.7)',
            }}>
              Fazith
            </span>
          </p>
          <p style={{
            fontSize: 13,
            color: dark ? 'rgba(200,170,180,0.45)' : 'rgba(100,60,70,0.45)',
            fontFamily: 'Inter, sans-serif',
            marginBottom: 24,
          }}>
            For my beloved wife,{' '}
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: 15,
              background: dark
                ? 'linear-gradient(135deg, #d4a86a, #f0d080, #e8798a)'
                : 'linear-gradient(135deg, #7b1640, #a83452, #d4606e)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Eswari
            </span>
          </p>
        </motion.div>

        {/* Quote */}
        <div style={{
          display: 'inline-block',
          background: dark ? 'rgba(13,5,16,0.4)' : 'rgba(255,255,255,0.4)',
          backdropFilter: 'blur(16px)',
          border: `1px solid ${dark ? 'rgba(212,168,106,0.08)' : 'rgba(212,168,106,0.12)'}`,
          borderRadius: 16,
          padding: '14px 24px',
          marginBottom: 20,
        }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 14,
            lineHeight: 1.8,
            color: dark ? 'rgba(200,170,180,0.4)' : 'rgba(100,60,70,0.4)',
          }}>
            "Every song has a memory.<br />Every memory has you."
          </p>
        </div>

        {/* Bottom tag */}
        <motion.div
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        >
          <span style={{ color: dark ? 'rgba(212,168,106,0.3)' : 'rgba(168,52,82,0.25)', fontSize: 9 }}>✦</span>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 12,
            background: dark
              ? 'linear-gradient(135deg, #d4a86a, #f0d080, #e8798a)'
              : 'linear-gradient(135deg, #7b1640, #d4606e, #d4a86a)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 600,
            letterSpacing: '0.04em',
          }}>
            Fazith ❤️ Eswari
          </span>
          <span style={{ color: dark ? 'rgba(212,168,106,0.3)' : 'rgba(168,52,82,0.25)', fontSize: 9 }}>✦</span>
        </motion.div>
      </div>
    </motion.footer>
  );
}