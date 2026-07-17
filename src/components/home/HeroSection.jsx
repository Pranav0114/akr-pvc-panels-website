import { lazy, Suspense, useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, MessageCircle, Star, CheckCircle, ChevronDown,
} from 'lucide-react'
import AnimatedCounter from '../ui/AnimatedCounter'
import { WHATSAPP_INQUIRY_URL, STATS, PRODUCTS, BRAND } from '../../utils/constants'

const FloatingPanels = lazy(() => import('../three/FloatingPanels'))

// ─── Headline config ─────────────────────────────────────────────────────────
const HEADLINE_LINES = [
  { words: ['Transform', 'Your'], accent: false },
  { words: ['Interiors'],         accent: true  },
  { words: ['with', 'Premium'],   accent: false },
  { words: ['PVC', 'Panels'],     accent: false },
]

const PILLS = [
  { label: 'Waterproof',     color: '#1565C0' },
  { label: '500+ Designs',   color: '#E53935' },
  { label: 'Easy Install',   color: '#FBC02D' },
  { label: '10-yr Warranty', color: '#43A047' },
]

// ─── Word animation ───────────────────────────────────────────────────────────
function AnimatedHeadline({ ready }) {
  let wordIndex = 0
  return (
    <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-brand-black leading-[1.13] tracking-tight">
      {HEADLINE_LINES.map((line, li) => (
        <span key={li} className="block">
          {line.words.map((word, wi) => {
            const idx = wordIndex++
            return (
              <motion.span
                key={wi}
                initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className={`inline-block mr-[0.3em] ${line.accent ? 'relative' : ''}`}
              >
                {line.accent ? (
                  <>
                    <span className="text-brand-red">{word}</span>
                    {/* Squiggle underline */}
                    <svg
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 w-full overflow-visible"
                      viewBox="0 0 200 10"
                      preserveAspectRatio="none"
                      height="8"
                    >
                      <motion.path
                        d="M2 7 Q50 1 100 6 Q150 11 198 5"
                        stroke="#FBC02D"
                        strokeWidth="2.8"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={ready ? { pathLength: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.55 }}
                      />
                    </svg>
                  </>
                ) : word}
              </motion.span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

// ─── Right-side image collage (mobile) / floating badges (desktop) ────────────
function ProductImageCollage() {
  const items = [
    { src: PRODUCTS[0].image, label: PRODUCTS[0].name, accent: PRODUCTS[0].accentColor },
    { src: PRODUCTS[1].image, label: PRODUCTS[1].name, accent: PRODUCTS[1].accentColor },
    { src: PRODUCTS[2].image, label: PRODUCTS[2].name, accent: PRODUCTS[2].accentColor },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
      className="relative h-[600px]"
    >
      {/* Background tile */}
      <div className="absolute inset-4 bg-gradient-to-br from-gray-50 via-white to-gray-100 rounded-3xl border border-gray-100" />

      {/* Diagonal grid accent */}
      <div
        className="absolute inset-4 rounded-3xl overflow-hidden opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #e0e0e0 0, #e0e0e0 1px, transparent 0, transparent 50%)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Brand color blobs behind canvas */}
      <div className="absolute inset-4 rounded-3xl overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-red/6 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-yellow/8 rounded-full blur-2xl" />
      </div>

      {/* Three.js floating panels */}
      <Suspense fallback={null}>
        <FloatingPanels className="absolute inset-0 z-10" />
      </Suspense>

      {/* ── Floating info cards ── */}

      {/* Top-left: Featured product */}
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-7 -left-4 z-20 glass-card rounded-2xl px-4 py-3 shadow-xl"
      >
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-0.5">Trending Now</p>
        <p className="font-display font-bold text-brand-black text-sm">Fluted Panels</p>
        <div className="flex gap-0.5 mt-1.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-brand-yellow text-brand-yellow" />
          ))}
        </div>
      </motion.div>

      {/* Bottom-right: Certified */}
      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        className="absolute bottom-14 -right-4 z-20 glass-card rounded-2xl px-4 py-3 shadow-xl"
      >
        <p className="text-[10px] font-bold text-brand-green uppercase tracking-widest">✓ Certified</p>
        <p className="font-display font-bold text-brand-black text-sm mt-0.5">UV Marble Sheets</p>
        <p className="text-[11px] text-gray-400 mt-0.5">Luxury Finish</p>
      </motion.div>

      {/* Right-center: Designs count */}
      <motion.div
        animate={{ x: [0, 7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        className="absolute top-1/2 -right-5 -translate-y-1/2 z-20 glass-card rounded-2xl px-3.5 py-3 shadow-xl"
      >
        <p className="font-display text-2xl font-bold text-brand-red leading-none">500+</p>
        <p className="text-[10px] text-gray-500 leading-tight mt-0.5">Designs<br />Available</p>
      </motion.div>

      {/* Small product preview cards */}
      {items.map((item, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -(5 + i * 3), 0] }}
          transition={{
            duration: 4 + i * 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
          className="absolute z-20 w-20 h-16 rounded-xl overflow-hidden shadow-lg border-2 border-white"
          style={{
            bottom: `${70 + i * 55}px`,
            left: i % 2 === 0 ? '-10px' : 'auto',
            right: i % 2 !== 0 ? '10px' : 'auto',
          }}
        >
          <div
            className="w-full h-full"
            style={{ background: `linear-gradient(135deg, ${item.accent}20, ${item.accent}50)` }}
          >
            <img
              src={item.src}
              alt={item.label}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.opacity = '0' }}
            />
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-0.5"
            style={{ backgroundColor: item.accent }}
          />
        </motion.div>
      ))}
    </motion.div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const containerRef = useRef(null)
  const [ready, setReady] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const contentY  = useTransform(scrollYProgress, [0, 1], [0, 110])
  const contentOp = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Small delay so animations fire AFTER the panel reveal finishes
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >
      {/* ── Background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Dot-grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: 'radial-gradient(circle, #c4c4c4 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        {/* Color blobs */}
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-brand-red/5 rounded-full blur-[90px]"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-brand-yellow/6 rounded-full blur-[80px]"
        />
        <div className="absolute top-1/2 left-1/3 w-[350px] h-[350px] bg-brand-green/4 rounded-full blur-[70px] -translate-y-1/2" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-6rem)]">

          {/* ── Left: Content ── */}
          <motion.div style={{ y: contentY, opacity: contentOp }} className="flex flex-col justify-center">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-red/8 border border-brand-red/15 rounded-full text-brand-red text-sm font-semibold w-fit mb-6"
            >
              <Star className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow" />
              {BRAND.tagline}
            </motion.div>

            {/* Animated headline — word-by-word blur reveal */}
            <AnimatedHeadline ready={ready} />

            {/* Sub headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-7 text-lg text-gray-500 leading-relaxed max-w-xl"
            >
              Stylish, durable and elegant panel solutions for modern homes, offices and commercial spaces —
              from PVC panels to fluted walls and UV marble sheets.
            </motion.p>

            {/* Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap gap-x-5 gap-y-2.5 mt-5"
            >
              {PILLS.map((pill, i) => (
                <motion.span
                  key={pill.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={ready ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.72 + i * 0.07, type: 'spring', stiffness: 300, damping: 20 }}
                  className="inline-flex items-center gap-1.5 text-sm text-gray-600"
                >
                  <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: pill.color }} />
                  {pill.label}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.85 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-red text-white font-semibold rounded-xl hover:bg-brand-red-dark transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 text-base"
              >
                Explore Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <motion.a
                href={WHATSAPP_INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1da851] transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 text-base whatsapp-pulse"
              >
                <MessageCircle className="w-5 h-5" />
                Get Quote on WhatsApp
              </motion.a>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 1.0 }}
              className="grid grid-cols-4 gap-3 mt-12 pt-8 border-t border-gray-100"
            >
              {STATS.map((stat, i) => (
                <div key={i} className="text-center lg:text-left">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-brand-red leading-none">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1.5 leading-tight">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: 3D canvas + image accents (desktop only) ── */}
          <div className="hidden lg:block">
            <ProductImageCollage />
          </div>

          {/* ── Mobile product image strip ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="lg:hidden grid grid-cols-3 gap-3"
          >
            {PRODUCTS.map((p, i) => (
              <div
                key={p.id}
                className="aspect-square rounded-xl overflow-hidden shadow-md"
                style={{ background: `linear-gradient(135deg, ${p.accentColor}20, ${p.accentColor}40)` }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.opacity = '0' }}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-300"
      >
        <span className="text-[10px] tracking-widest uppercase font-medium">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  )
}
