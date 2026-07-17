import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, Phone, ArrowRight, Sparkles } from 'lucide-react'
import { WHATSAPP_INQUIRY_URL, CONTACT } from '../../utils/constants'

export default function CTASection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-black via-gray-900 to-brand-black" />

      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-red/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-brand-green/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          {/* Label */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/15 rounded-full text-white/70 text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
            Ready to Transform Your Space?
          </span>

          {/* Headline */}
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl mx-auto">
            Get a Free Quote{' '}
            <span className="text-brand-yellow">Today</span>
          </h2>

          <p className="text-lg text-white/60 max-w-xl mx-auto mb-10 leading-relaxed">
            Contact us on WhatsApp for instant pricing, product advice and to schedule a free consultation.
            Our team responds within minutes.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={WHATSAPP_INQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#1da851] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 text-base min-w-48 justify-center whatsapp-pulse"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us Now
            </a>

            <a
              href="tel:+919945772061"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 text-base min-w-48 justify-center backdrop-blur-sm"
            >
              <Phone className="w-5 h-5" />
              {CONTACT.phone}
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-bold rounded-xl hover:bg-brand-red-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 text-base min-w-48 justify-center"
            >
              Send Inquiry
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Trust line */}
          <p className="text-white/30 text-sm mt-8">
            ✓ Free consultation &nbsp; ✓ Same-day response &nbsp; ✓ No obligation quote
          </p>
        </motion.div>
      </div>
    </section>
  )
}
