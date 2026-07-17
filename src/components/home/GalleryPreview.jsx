import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ZoomIn, MapPin } from 'lucide-react'
import { GALLERY_ITEMS } from '../../utils/constants'
import SectionHeader from '../ui/SectionHeader'

const PREVIEW_ITEMS = GALLERY_ITEMS.slice(0, 6)

const GRADIENT_COLORS = [
  'from-rose-100 to-pink-100',
  'from-amber-100 to-yellow-100',
  'from-emerald-100 to-green-100',
  'from-blue-100 to-cyan-100',
  'from-violet-100 to-purple-100',
  'from-orange-100 to-red-100',
]

function GalleryCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-xl bg-gray-100 cursor-pointer"
      style={{ aspectRatio: index === 0 || index === 3 ? '4/3' : '3/4' }}
    >
      {/* Gradient fallback */}
      <div className={`absolute inset-0 bg-gradient-to-br ${GRADIENT_COLORS[index % GRADIENT_COLORS.length]}`} />

      {/* Image */}
      <img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        onError={(e) => { e.target.style.opacity = '0' }}
      />

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Zoom icon */}
      <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
        <ZoomIn className="w-4 h-4 text-white" />
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
        <p className="text-white font-semibold text-sm">{item.title}</p>
        <p className="text-white/70 text-xs flex items-center gap-1 mt-0.5">
          <MapPin className="w-3 h-3" />
          {item.location}
        </p>
      </div>
    </motion.div>
  )
}

export default function GalleryPreview() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <SectionHeader
          label="Our Work"
          labelColor="green"
          title="Real Projects,"
          highlight="Real Results"
          subtitle="See how AKR panels have transformed spaces across India — from living rooms to luxury hotels."
          className="mb-12"
        />

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {PREVIEW_ITEMS.map((item, i) => (
            <GalleryCard key={item.id} item={item} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-10"
        >
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-all duration-300 shadow-md hover:-translate-y-0.5"
          >
            View Full Gallery
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
