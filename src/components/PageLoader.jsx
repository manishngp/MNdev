import { motion } from 'framer-motion'

export default function PageLoader() {
  return (
    <div className="fixed inset-0 bg-dark-900 flex flex-col items-center justify-center z-[9999]">
      {/* Glowing ring */}
      <div className="relative w-20 h-20 mb-8">
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-brand-500/20"
          animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-t-2 border-brand-500"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-3 rounded-full bg-brand-500/10 flex items-center justify-center">
          <span className="text-brand-400 font-display font-bold text-lg">M N</span>
        </div>
      </div>

      {/* Brand name */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-display font-bold text-2xl tracking-widest"
      >
        <span className="text-white">M N</span>
        <span className="text-brand-400">  developer</span>
      </motion.div>

      {/* Loading bar */}
      <div className="mt-6 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-500 to-brand-300 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-xs font-mono text-gray-500 tracking-widest"
      >
        INITIALIZING...
      </motion.p>
    </div>
  )
}
