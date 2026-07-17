import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { PRODUCTS } from '../../utils/constants'
import SectionHeader from '../ui/SectionHeader'

const BADGE_STYLES = {
  red:    'bg-brand-red text-white',
  yellow: 'bg-brand-yellow text-brand-black',
  green:  'bg-brand-green text-white',
}

const GRADIENT_BG = {
  red:    'from-red-50 to-orange-50',
  yellow: 'from-yellow-50 to-amber-50',
  green:  'from-green-50 to-emerald-50',
}

function ProductCard({ product, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.14, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 transition-shadow duration-500 flex flex-col"
    >
      {/* Image */}
      <div className={`relative h-60 overflow-hidden bg-gradient-to-br ${GRADIENT_BG[product.badgeColor]}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          style={{ '--tw-scale-x': '1.08', '--tw-scale-y': '1.08' }}
          onError={(e) => { e.target.style.opacity = '0' }}
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>
        {/* Badge */}
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${BADGE_STYLES[product.badgeColor]}`}>
          {product.badge}
        </span>
        {/* Bottom color bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: product.accentColor }} />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: product.accentColor }}>
          {product.tagline}
        </p>
        <h3 className="font-display text-xl font-bold text-brand-black group-hover:text-brand-red transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Feature tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {product.features.slice(0, 3).map((f, i) => (
            <span key={i} className="text-xs px-2.5 py-1 bg-gray-50 text-gray-500 rounded-full border border-gray-100">
              {f}
            </span>
          ))}
        </div>

        <Link
          to={`/products#${product.id}`}
          className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold group/btn"
          style={{ color: product.accentColor }}
        >
          View Collection
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  )
}

export default function FeaturedProducts() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader
          label="Our Products"
          labelColor="yellow"
          title="Premium Panel"
          highlight="Collections"
          subtitle="Explore our range of premium interior panels — designed to transform any space into a stunning work of art."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            View All Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
