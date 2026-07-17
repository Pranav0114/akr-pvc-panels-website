import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, MessageCircle, ArrowRight, ChevronRight } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import CTASection from '../components/home/CTASection'
import { PRODUCTS, WHATSAPP_INQUIRY_URL } from '../utils/constants'

const BADGE_STYLES = {
  red:    'bg-brand-red text-white',
  yellow: 'bg-brand-yellow text-brand-black',
  green:  'bg-brand-green text-white',
}

function PageHero() {
  return (
    <section className="relative pt-24 pb-16 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-red/4 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4" />
      </div>
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full text-brand-yellow text-sm font-semibold mb-5">
            Premium Collections
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-black leading-tight mb-5">
            Our <span className="text-brand-red">Product</span> Range
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            Three premium product lines — each engineered for beauty, durability and ease of installation.
            Transform any interior with confidence.
          </p>
        </motion.div>

        {/* Category nav pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {PRODUCTS.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:border-brand-red hover:text-brand-red transition-all shadow-sm hover:shadow-md"
            >
              <ChevronRight className="w-3.5 h-3.5" />
              {p.name}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ProductGallery({ images, accentColor }) {
  const [active, setActive] = useState(0)

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="rounded-xl overflow-hidden aspect-[4/3] relative shadow-lg" style={{ backgroundColor: accentColor + '15' }}>
        <img
          src={images[active]}
          alt="Product"
          className="w-full h-full object-cover transition-opacity duration-300"
          onError={(e) => { e.target.style.opacity = '0' }}
        />
      </div>
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.slice(0, 4).map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-lg overflow-hidden aspect-square transition-all ${
                i === active ? 'ring-2 ring-offset-2 opacity-100' : 'opacity-60 hover:opacity-100'
              }`}
              style={{ '--tw-ring-color': accentColor }}
            >
              <div className="w-full h-full bg-gray-100">
                <img
                  src={img}
                  alt={`View ${i + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.opacity = '0' }}
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ProductSection({ product, reverse }) {
  const whatsappMsg = `https://wa.me/919945772061?text=Hello!%20I'm%20interested%20in%20your%20${encodeURIComponent(product.name)}.%20Please%20share%20more%20details.`

  return (
    <section id={product.id} className="section-padding scroll-mt-20">
      <div className="container-custom">
        {/* Header banner */}
        <div
          className="relative rounded-2xl overflow-hidden mb-12 py-10 px-8 text-center shadow-sm"
          style={{ background: `linear-gradient(135deg, ${product.gradientFrom}, ${product.gradientTo})` }}
        >
          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${BADGE_STYLES[product.badgeColor]}`}>
            {product.badge}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-black mb-2">{product.name}</h2>
          <p className="text-gray-600 max-w-xl mx-auto">{product.tagline}</p>
          {/* Accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: product.accentColor }} />
        </div>

        {/* Content grid */}
        <div className={`grid lg:grid-cols-2 gap-14 items-start ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className={reverse ? 'lg:order-2' : ''}
          >
            <ProductGallery images={product.gallery} accentColor={product.accentColor} />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className={`space-y-7 ${reverse ? 'lg:order-1' : ''}`}
          >
            <p className="text-gray-500 leading-relaxed text-lg">{product.description}</p>

            {/* Features */}
            <div>
              <h3 className="font-display text-xl font-bold text-brand-black mb-4">Key Features</h3>
              <ul className="grid grid-cols-1 gap-2.5">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: product.accentColor }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications */}
            <div>
              <h3 className="font-display text-xl font-bold text-brand-black mb-4">Applications</h3>
              <div className="flex flex-wrap gap-2">
                {product.applications.map((app, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 rounded-full text-sm font-medium border"
                    style={{ color: product.accentColor, borderColor: product.accentColor + '30', backgroundColor: product.accentColor + '08' }}
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappMsg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1da851] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                Get Quote
              </a>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-brand-black text-brand-black font-semibold rounded-xl hover:bg-brand-black hover:text-white transition-all"
              >
                Download Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mt-16" />
      </div>
    </section>
  )
}

export default function Products() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 300)
    }
  }, [location])

  return (
    <main>
      <PageHero />
      {PRODUCTS.map((product, i) => (
        <ProductSection key={product.id} product={product} reverse={i % 2 !== 0} />
      ))}
      <CTASection />
    </main>
  )
}
