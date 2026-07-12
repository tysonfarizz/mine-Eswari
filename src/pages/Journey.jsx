import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export default function Journey() {
  const { journey } = useApp();

  return (
    <div className="min-h-screen pb-28 pt-20 px-4 relative z-10">
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold love-gradient">Our Journey 🗺️</h1>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">From the beginning to forever</p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-pink via-rose-gold to-rose-dark opacity-40 rounded-full" />

          <div className="space-y-6">
            {journey.map((event, index) => (
              <motion.div key={event.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="relative pl-14">
                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                  className={`absolute left-4 top-1 w-5 h-5 rounded-full border-[3px] border-white dark:border-gray-800 shadow-lg z-10 ${
                    event.unlocked ? 'bg-gradient-to-br from-rose-pink to-rose-gold shadow-rose-pink/30' : 'bg-gray-300 dark:bg-gray-600'
                  } ${event.unlocked ? 'animate-glow-pulse' : ''}`} />

                <motion.div whileHover={{ scale: 1.02 }} className={`glass-card rounded-2xl p-4 transition-all ${event.unlocked ? '' : 'opacity-60'}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{event.icon}</span>
                    <div>
                      <h3 className={`font-semibold ${event.unlocked ? 'text-gray-700 dark:text-gray-200' : 'text-gray-400 dark:text-gray-500'}`}>
                        {event.title}
                      </h3>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        {event.unlocked 
                          ? new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                          : 'Coming Soon...'}
                      </p>
                    </div>
                  </div>
                  {event.unlocked && (
                    <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                      className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                      {event.description}
                    </motion.p>
                  )}
                  {!event.unlocked && (
                    <div className="flex items-center gap-2 ml-1">
                      <span className="text-xs text-gray-400">🔒</span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">Waiting to be written...</span>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-8 mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
            <span className="text-xs love-gradient-soft">Our story is still being written...</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}