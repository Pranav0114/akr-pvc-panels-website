import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn, MapPin } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import CTASection from '../components/home/CTASection'
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../utils/constants'

const GRADIENT_COLORS = [
  'from-rose-100 to-pink-200',
  'from-amber-100 to-yellow-200',
  'from-emerald-100 to-green-200',
  'from-blue-100 to-cyan-200',
  'from-violet-100 to-purple-200',
  'from-orange-100 to-red-200',
  'from-teal-100 to-cyan-200',
  'from-indigo-100 to-blue-200',
  'from-pink-100 to-rose-200',
  'from-lime-100 to-green-200',
  'from-sky-100 to-blue-200',
  'from-fuchsia-100 to-purple-200',
]

function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const item = items[activeIndex]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Counter */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
          {activeIndex + 1} / {items.length}
        </div>

        {/* Prev */}
        <button
          onClick={(e) => { e.stopPropagation(); onPrev() }}
          disabled={activeIndex === 0}
          className="absolute left-4 w-11 h-11 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors disabled:opacity-20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Image */}
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="max-w-4xl max-h-[80vh] mx-16 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <div className={`rounded-xl overflow-hidden bg-gradient-to-br ${GRADIENT_COLORS[item.id % GRADIENT_COLORS.length]} shadow-2xl`}>
            <img
              src={item.image}
              alt={item.title}
              className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
              onError={(e) => {
                e.target.style.opacity = '0'
                e.target.parentElement.style.minHeight = '300px'
                e.target.parentElement.style.minWidth = '400px'
              }}
            />
          </div>
          {/* Caption */}
          <div className="text-center mt-4">
            <p className="text-white font-semibold">{item.title}</p>
            <p className="text-white/50 text-sm flex items-center justify-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5" />
              {item.location}
            </p>
          </div>
        </motion.div>

        {/* Next */}
        <button
          onClick={(e) => { e.stopPropagation(); onNext() }}
          disabled={activeIndex === items.length - 1}
          className="absolute right-4 w-11 h-11 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors disabled:opacity-20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

function GalleryItem({ item, index, onOpen, colorIndex }) {
  const isWide = index % 5 === 0 || index % 5 === 3

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      onClick={() => onOpen(index)}
      className={`group relative overflow-hidden rounded-xl cursor-pointer ${isWide ? 'row-span-2' : ''}`}
      style={{ aspectRatio: isWide ? '3/4' : '1/1' }}
    >
      {/* Gradient fallback */}
      <div className={`absolute inset-0 bg-gradient-to-br ${GRADIENT_COLORS[colorIndex % GRADIENT_COLORS.length]}`} />

      {/* Image */}
      <img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        onError={(e) => { e.target.style.opacity = '0' }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Zoom icon */}
      <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
        <ZoomIn className="w-4 h-4 text-white" />
      </div>

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
        <p className="text-white font-semibold text-sm">{item.title}</p>
        <p className="text-white/60 text-xs flex items-center gap-1 mt-0.5">
          <MapPin className="w-3 h-3" />
          {item.location}
        </p>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((i) => i.category === activeFilter)

  const openLightbox  = useCallback((i) => setLightboxIndex(i), [])
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const prevImage     = useCallback(() => setLightboxIndex((i) => Math.max(0, i - 1)), [])
  const nextImage     = useCallback(() => setLightboxIndex((i) => Math.min(filtered.length - 1, i + 1)), [filtered.length])

  return (
    <main>
      {/* Page Hero */}
      <section className="relative pt-24 pb-14 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-green/4 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4 pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-green/8 border border-brand-green/15 rounded-full text-brand-green text-sm font-semibold mb-5">
              Installation Gallery
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-black leading-tight mb-5">
              Real Projects,{' '}
              <span className="text-brand-red">Stunning Results</span>
            </h1>
            <p className="text-lg text-gray-500">
              Browse our portfolio of completed installations across India — from residential homes to commercial spaces.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters + Gallery */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeFilter === cat.id
                    ? 'bg-brand-red text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.label}
                <span className="ml-2 opacity-60 text-xs">
                  ({cat.id === 'all' ? GALLERY_ITEMS.length : GALLERY_ITEMS.filter(i => i.category === cat.id).length})
                </span>
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
            >
              {filtered.map((item, i) => (
                <GalleryItem
                  key={item.id}
                  item={item}
                  index={i}
                  onOpen={openLightbox}
                  colorIndex={item.id}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              No images in this category yet. Check back soon!
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          activeIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}

      <CTASection />
    </main>
  )
}
