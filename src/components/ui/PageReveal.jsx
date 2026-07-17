import { useRef } from 'react'
import { motion } from 'framer-motion'
import BrandLogo from './BrandLogo'

// 8 vertical "PVC panel" strips that rise up to reveal the page
const STRIPS = [
  { color: '#212121' },
  { color: '#E53935' },
  { color: '#F0EDEA' },
  { color: '#FBC02D' },
  { color: '#FFFFFF' },
  { color: '#43A047' },
  { color: '#EEEBE8' },
  { color: '#E53935' },
]

const EASING = [0.76, 0, 0.24, 1]

export default function PageReveal({ onComplete }) {
  const lastStripRef = useRef(false)

  return (
    <div className="fixed inset-0 z-[9998] overflow-hidden pointer-events-none">

      {/* Brand logo on white card — floats above all strips */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 14 }}
        animate={{
          opacity: [0, 1, 1, 0],
          scale:   [0.88, 1, 1, 1.05],
          y:       [14,   0, 0, -16],
        }}
        transition={{ duration: 1.3, times: [0, 0.18, 0.62, 1], ease: 'easeOut' }}
        className="absolute inset-0 flex items-center justify-center z-20 select-none px-6"
      >
        {/* White pill so logo colours are always readable over any strip */}
        <div className="bg-white rounded-2xl px-10 py-7 shadow-2xl flex flex-col items-center gap-4">
          <BrandLogo size="lg" center showTagline />

          {/* Brand colour dots */}
          <div className="flex gap-2">
            {['#E53935', '#FBC02D', '#43A047'].map((c, i) => (
              <motion.div
                key={c}
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: c }}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.4, 1] }}
                transition={{ delay: 0.28 + i * 0.07, duration: 0.5, type: 'spring' }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Panel strips */}
      <div className="absolute inset-0 flex">
        {STRIPS.map((strip, i) => (
          <motion.div
            key={i}
            className="flex-1 h-[105%]"
            style={{ backgroundColor: strip.color }}
            initial={{ y: '0%' }}
            animate={{ y: '-105%' }}
            transition={{
              duration: 0.78,
              delay: 0.12 + i * 0.065,
              ease: EASING,
            }}
            onAnimationComplete={() => {
              if (i === STRIPS.length - 1 && !lastStripRef.current) {
                lastStripRef.current = true
                onComplete?.()
              }
            }}
          />
        ))}
      </div>
    </div>
  )
}
