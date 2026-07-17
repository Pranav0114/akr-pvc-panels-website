import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { TESTIMONIALS } from '../../utils/constants'
import SectionHeader from '../ui/SectionHeader'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-200 fill-gray-200'}`}
        />
      ))}
    </div>
  )
}

function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-400 flex flex-col"
    >
      {/* Quote icon */}
      <div className="absolute top-5 right-5 opacity-8">
        <Quote className="w-8 h-8 text-brand-red" />
      </div>

      {/* Stars */}
      <StarRating rating={testimonial.rating} />

      {/* Review text */}
      <p className="text-sm text-gray-600 leading-relaxed mt-3 mb-5 flex-1 italic">
        "{testimonial.review}"
      </p>

      {/* Divider */}
      <div className="h-px bg-gray-100 mb-4" />

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
          style={{ backgroundColor: testimonial.avatarColor }}
        >
          {testimonial.initials}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-brand-black text-sm">{testimonial.name}</p>
          <p className="text-xs text-gray-400">{testimonial.location} · {testimonial.product}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const [page, setPage] = useState(0)
  const perPage = 3
  const totalPages = Math.ceil(TESTIMONIALS.length / perPage)
  const visible = TESTIMONIALS.slice(page * perPage, page * perPage + perPage)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeader
            label="Customer Stories"
            labelColor="yellow"
            title="What Our Customers"
            highlight="Say"
            subtitle="Thousands of happy customers across India trust AKR panels for their homes and businesses."
            center={false}
          />

          {/* Navigation */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-red hover:text-brand-red transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === page ? 'w-6 h-2.5 bg-brand-red' : 'w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-red hover:text-brand-red transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {visible.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Trust badge row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-gray-100"
        >
          {[
            { label: '5,000+', sub: 'Happy Customers' },
            { label: '4.9/5', sub: 'Average Rating' },
            { label: '98%', sub: 'Recommend Us' },
          ].map(({ label, sub }) => (
            <div key={label} className="text-center">
              <div className="font-display text-2xl font-bold text-brand-red">{label}</div>
              <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
