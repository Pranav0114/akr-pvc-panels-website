import { motion } from 'framer-motion'
import {
  Droplets, ShieldCheck, Wrench, Sparkles, Star, IndianRupee,
} from 'lucide-react'
import { WHY_CHOOSE_US } from '../../utils/constants'
import SectionHeader from '../ui/SectionHeader'

const ICON_MAP = { Droplets, ShieldCheck, Wrench, Sparkles, Star, IndianRupee }

function FeatureCard({ feature, index }) {
  const Icon = ICON_MAP[feature.icon] || Sparkles

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-shadow duration-400 overflow-hidden"
    >
      {/* Hover color wash */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-400 rounded-2xl"
        style={{ backgroundColor: feature.color }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: feature.bg }}
      >
        <Icon className="w-6 h-6" style={{ color: feature.color }} />
      </div>

      {/* Content */}
      <h3 className="font-display text-lg font-bold text-brand-black mb-2 group-hover:text-brand-red transition-colors duration-300">
        {feature.title}
      </h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        {feature.description}
      </p>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
        style={{ backgroundColor: feature.color }}
      />
    </motion.div>
  )
}

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader
          label="Why Choose AKR"
          labelColor="red"
          title="Everything You Need in a"
          highlight="Wall Panel"
          subtitle="We set the standard for quality, design and service in every product we make — here's why our customers keep coming back."
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
