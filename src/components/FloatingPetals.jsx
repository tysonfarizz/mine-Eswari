import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

const LIGHT_PETALS = ['#f5c9d0', '#e8798a', '#fce4ec', '#f5dde2', '#e8c4cc'];
const DARK_PETALS  = ['rgba(212,168,106,0.5)', 'rgba(168,52,82,0.4)', 'rgba(90,24,38,0.5)', 'rgba(200,144,106,0.35)', 'rgba(232,121,138,0.3)'];

// Petal shapes
const SHAPES = [
  // Rose petal
  'M10 28C10 28 0 18 0 10C0 4.48 4.48 0 10 0C15.52 0 20 4.48 20 10C20 18 10 28 10 28Z',
  // Heart shape small
  'M10 20C10 20 2 13 2 8C2 5.24 4.24 3 7 3C8.5 3 9.8 3.7 10 4.7C10.2 3.7 11.5 3 13 3C15.76 3 18 5.24 18 8C18 13 10 20 10 20Z',
  // Diamond leaf
  'M10 0 L20 14 L10 28 L0 14 Z',
];

export default function FloatingPetals({ count = 12 }) {
  const [petals, setPetals] = useState([]);
  const { settings } = useApp();
  const dark = settings.darkMode;
  const palette = dark ? DARK_PETALS : LIGHT_PETALS;

  useEffect(() => {
    const newPetals = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: 5 + Math.random() * 90,
      size: 8 + Math.random() * 14,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 10,
      color: palette[Math.floor(Math.random() * palette.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      xWave: (Math.random() - 0.5) * 80,
      blur: Math.random() > 0.7,
    }));
    setPetals(newPetals);
  }, [count, dark]);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }}>
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          style={{
            position: 'absolute',
            left: `${petal.x}%`,
            top: '-8%',
            filter: petal.blur ? `blur(${1 + Math.random()}px)` : undefined,
          }}
          animate={{
            y: ['0vh', '115vh'],
            x: [0, petal.xWave * 0.3, petal.xWave, petal.xWave * 0.6, 0],
            rotate: [0, 180, 360, 540, 720],
            opacity: [0, 0.7, 0.5, 0.3, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.6}
            viewBox="0 0 20 28"
            fill={petal.color}
          >
            <path d={petal.shape} />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}