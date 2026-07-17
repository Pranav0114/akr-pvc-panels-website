import { motion } from 'framer-motion'
import { Download, FileText, Eye, MessageCircle, Package } from 'lucide-react'
import CTASection from '../components/home/CTASection'
import SectionHeader from '../components/ui/SectionHeader'
import { CATALOG_ITEMS, WHATSAPP_INQUIRY_URL } from '../utils/constants'

const BADGE_STYLES = {
  '#E53935': { bg: 'bg-red-50',    text: 'text-brand-red' },
  '#FBC02D': { bg: 'bg-yellow-50', text: 'text-brand-yellow' },
  '#43A047': { bg: 'bg-green-50',  text: 'text-brand-green' },
}

function CatalogCard({ item, index }) {
  const badge = BADGE_STYLES[item.accentColor] || BADGE_STYLES['#E53935']

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = item.file
    link.download = item.file.split('/').pop()
    link.click()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 transition-shadow duration-500 flex flex-col"
    >
      {/* Cover image */}
      <div
        className="relative h-60 overflow-hidden flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${item.accentColor}15, ${item.accentColor}30)` }}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
          onError={(e) => { e.target.style.opacity = '0' }}
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Eye className="w-6 h-6 text-brand-black" />
          </div>
        </div>
        {/* Pages badge */}
        <div className={`absolute top-4 right-4 ${badge.bg} ${badge.text} text-xs font-bold px-3 py-1 rounded-full`}>
          {item.pages} Pages
        </div>
        {/* Bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: item.accentColor }} />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: item.accentColor + '15' }}>
            <FileText className="w-5 h-5" style={{ color: item.accentColor }} />
          </div>
          <div>
            <h3 className="font-display font-bold text-brand-black text-lg leading-tight">{item.name}</h3>
            <p className="text-xs text-gray-400 mt-0.5">PDF Catalog · {item.pages} pages</p>
          </div>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{item.description}</p>

        <button
          onClick={handleDownload}
          className="w-full flex items-center justify-center gap-2 py-3 font-semibold rounded-xl text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          style={{ backgroundColor: item.accentColor }}
        >
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>
    </motion.div>
  )
}

function PhysicalCatalog() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="bg-brand-black rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-brand-yellow/8 rounded-full blur-3xl" />

          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-yellow/15 border border-brand-yellow/20 rounded-full text-brand-yellow text-sm font-semibold mb-4">
                Physical Catalog
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                Want a Physical<br />Sample Book?
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                See and feel the actual textures, finishes and colors before you decide. Request a
                physical sample book or schedule a showroom visit with our experts.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_INQUIRY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1da851] transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Request via WhatsApp
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-1, 1, -1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-40 h-40 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center"
              >
                <Package className="w-16 h-16 text-white/30" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Catalog() {
  return (
    <main>
      {/* Page Hero */}
      <section className="relative pt-24 pb-14 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/4" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full text-brand-yellow text-sm font-semibold mb-5">
              Product Catalogs
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-black leading-tight mb-5">
              Download Our{' '}
              <span className="text-brand-red">Catalogs</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Browse our complete product collections offline. Download high-resolution PDFs packed
              with design inspiration, specifications and installation guides.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Catalog cards */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            label="Our Collections"
            labelColor="red"
            title="Explore &"
            highlight="Download"
            subtitle="Three comprehensive catalogs covering every product we offer — complete with design ideas, technical specs and application examples."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CATALOG_ITEMS.map((item, i) => (
              <CatalogCard key={item.id} item={item} index={i} />
            ))}
          </div>

          {/* Info note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center text-sm text-gray-400 mt-8"
          >
            Catalogs are updated periodically. Contact us for the latest additions and custom designs.
          </motion.p>
        </div>
      </section>

      <PhysicalCatalog />
      <CTASection />
    </main>
  )
}
