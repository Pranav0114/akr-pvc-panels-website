import { motion } from 'framer-motion'
import BrandLogo from './BrandLogo'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-red/5   rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-yellow/6 rounded-full blur-3xl  translate-x-1/2  translate-y-1/2" />
      <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-brand-green/4  rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      {/* Logo text */}
      <motion.div
        initial={{ scale: 0.55, opacity: 0, y: 24 }}
        animate={{ scale: 1,    opacity: 1, y: 0  }}
        transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
        className="relative z-10 mb-10"
      >
        <BrandLogo size="xl" center showTagline />
      </motion.div>

      {/* Loading bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 w-56"
      >
        <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="h-full rounded-full loading-bar"
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-gray-300 mt-3 tracking-widest uppercase"
        >
          Loading…
        </motion.p>
      </motion.div>

      {/* Brand colour dots */}
      <div className="absolute bottom-12 flex gap-3 z-10">
        {['#E53935', '#FBC02D', '#43A047'].map((color, i) => (
          <motion.div
            key={color}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 300 }}
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </motion.div>
  )
}
