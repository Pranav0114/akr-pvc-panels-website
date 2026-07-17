import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import AnimatedCounter from '../ui/AnimatedCounter'
import { STATS } from '../../utils/constants'

const VALUES = [
  'Trusted by 5000+ happy customers across India',
  'ISO certified manufacturing process',
  'Dedicated after-sales support team',
  'Fast delivery & professional installation',
]

export default function AboutPreview() {
  return (
    <section className="section-padding bg-gray-50 overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Image mosaic */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300">
              <img
                src="https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=80"
                alt="AKR PVC Panels showroom"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.opacity = '0' }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-transparent" />
            </div>

            {/* Small image overlay */}
            <div className="absolute -bottom-8 -right-6 w-44 h-36 rounded-xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-br from-gray-100 to-gray-200">
              <img
                src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=400&q=80"
                alt="AKR Team"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.opacity = '0' }}
              />
            </div>

            {/* Floating stat card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-6 glass-card rounded-2xl p-4 shadow-xl"
            >
              <div className="font-display text-3xl font-bold text-brand-red leading-none">
                <AnimatedCounter value={10} suffix="+" />
              </div>
              <div className="text-xs text-gray-500 mt-1 font-medium">Years of Excellence</div>
            </motion.div>

            {/* Brand color stripe */}
            <div className="absolute bottom-0 left-0 right-12 h-1.5 rounded-b-2xl overflow-hidden">
              <div className="h-full bg-gradient-to-r from-brand-red via-brand-yellow to-brand-green" />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-green/8 border border-brand-green/15 rounded-full text-brand-green text-sm font-semibold mb-5">
              About AKR
            </span>

            <h2 className="section-heading mb-5">
              A Decade of{' '}
              <span className="text-brand-red">Premium</span>{' '}
              Interior Excellence
            </h2>

            <p className="text-gray-500 leading-relaxed mb-4">
              Founded with a passion for beautiful interiors, AKR PVC Panels has been transforming
              homes, offices and commercial spaces for over 10 years. We believe everyone deserves
              an interior that looks luxurious without the luxury price tag.
            </p>
            <p className="text-gray-500 leading-relaxed mb-7">
              From our extensive range of PVC panels and architectural fluted panels to our premium
              UV marble sheets, every product is carefully crafted to deliver the perfect balance of
              aesthetics, durability and value.
            </p>

            {/* Checklist */}
            <ul className="space-y-3 mb-8">
              {VALUES.map((v, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 text-sm text-gray-600"
                >
                  <CheckCircle className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                  {v}
                </motion.li>
              ))}
            </ul>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-4 mb-8 py-6 border-y border-gray-100">
              {STATS.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="font-display text-2xl font-bold text-brand-red">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-7 py-3 bg-brand-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-all duration-300 shadow-md hover:-translate-y-0.5"
            >
              Our Full Story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
