import { motion } from 'framer-motion'

export default function SectionHeader({
  label,
  labelColor = 'red',
  title,
  highlight,
  subtitle,
  center = true,
  className = '',
}) {
  const labelStyles = {
    red:    'bg-brand-red/8 border-brand-red/15 text-brand-red',
    yellow: 'bg-brand-yellow/10 border-brand-yellow/20 text-brand-yellow',
    green:  'bg-brand-green/8 border-brand-green/15 text-brand-green',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={`${center ? 'text-center' : ''} ${className}`}
    >
      {label && (
        <span className={`inline-flex items-center gap-2 px-4 py-1.5 border rounded-full text-sm font-semibold mb-4 ${labelStyles[labelColor]}`}>
          {label}
        </span>
      )}
      <h2 className="section-heading">
        {title}{' '}
        {highlight && <span className="text-brand-red">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className={`text-lg text-gray-500 mt-4 leading-relaxed ${center ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
