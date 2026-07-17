import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Phone, Mail, MapPin, MessageCircle, Send,
  CheckCircle2, Clock, Loader2,
} from 'lucide-react'
import { CONTACT, PRODUCTS, WHATSAPP_INQUIRY_URL } from '../utils/constants'

const PRODUCT_OPTIONS = ['', ...PRODUCTS.map((p) => p.name), 'Other / General Inquiry']

function ContactInfoCard({ icon: Icon, label, value, href, color }) {
  const content = (
    <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors" style={{ backgroundColor: color + '12' }}>
        <Icon className="w-5 h-5 transition-colors" style={{ color }} />
      </div>
      <div>
        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">{label}</p>
        <p className="font-semibold text-brand-black text-sm leading-snug">{value}</p>
      </div>
    </div>
  )

  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
      {content}
    </a>
  ) : content
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', product: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.phone.trim())   e.phone   = 'Phone number is required'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Please describe your requirement'
    return e
  }

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((err) => ({ ...err, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('loading')
    const msg = `Hello AKR PVC Panels!%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AEmail: ${encodeURIComponent(form.email || 'Not provided')}%0AProduct Interest: ${encodeURIComponent(form.product || 'General')}%0AMessage: ${encodeURIComponent(form.message)}`

    setTimeout(() => {
      setStatus('success')
      window.open(`https://wa.me/919945772061?text=${msg}`, '_blank')
    }, 600)
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-16 px-8"
      >
        <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8 text-brand-green" />
        </div>
        <h3 className="font-display text-2xl font-bold text-brand-black mb-2">Message Sent!</h3>
        <p className="text-gray-500 mb-6">
          Your inquiry has been sent via WhatsApp. Our team will respond within minutes!
        </p>
        <button
          onClick={() => { setStatus('idle'); setForm({ name: '', email: '', phone: '', product: '', message: '' }) }}
          className="text-brand-red font-semibold text-sm hover:underline"
        >
          Send another inquiry
        </button>
      </motion.div>
    )
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-brand-black placeholder-gray-400 outline-none transition-all duration-200 focus:ring-2 bg-white ${
      errors[field]
        ? 'border-red-300 focus:border-brand-red focus:ring-brand-red/20'
        : 'border-gray-200 focus:border-brand-red focus:ring-brand-red/15'
    }`

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
            Full Name <span className="text-brand-red">*</span>
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={inputClass('name')}
          />
          {errors.name && <p className="text-xs text-brand-red mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
            Phone <span className="text-brand-red">*</span>
          </label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass('phone')}
          />
          {errors.phone && <p className="text-xs text-brand-red mt-1">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
          Email Address
        </label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com (optional)"
          className={inputClass('email')}
        />
        {errors.email && <p className="text-xs text-brand-red mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
          Product Interest
        </label>
        <select
          name="product"
          value={form.product}
          onChange={handleChange}
          className={`${inputClass('product')} cursor-pointer`}
        >
          {PRODUCT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt || 'Select a product...'}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
          Message / Requirements <span className="text-brand-red">*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="Describe your project, room size, preferred designs, quantity or any specific requirements..."
          className={`${inputClass('message')} resize-none`}
        />
        {errors.message && <p className="text-xs text-brand-red mt-1">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2.5 py-4 bg-brand-red text-white font-bold rounded-xl hover:bg-brand-red-dark transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <><Loader2 className="w-5 h-5 animate-spin" /> Sending…</>
        ) : (
          <><Send className="w-5 h-5" /> Send via WhatsApp</>
        )}
      </button>

      <p className="text-xs text-gray-400 text-center">
        Your inquiry will be sent directly to our WhatsApp for the fastest response.
      </p>
    </form>
  )
}

export default function Contact() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-24 pb-14 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/4 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/4" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-red/8 border border-brand-red/15 rounded-full text-brand-red text-sm font-semibold mb-5">
              Get In Touch
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-black leading-tight mb-5">
              Let's Transform Your{' '}
              <span className="text-brand-red">Space</span>
            </h1>
            <p className="text-lg text-gray-500">
              Send us your requirements and get a personalised quote. Our team responds within minutes on WhatsApp.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main contact section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Left: Contact info + quick actions */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-brand-black mb-2">Contact Information</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Reach us through any of the channels below. We're available 7 days a week for
                  inquiries, quotes and consultation.
                </p>
              </div>

              {/* Contact cards */}
              <div className="space-y-3">
                <ContactInfoCard
                  icon={MessageCircle}
                  label="WhatsApp (Fastest)"
                  value="+91 99457 72061"
                  href={WHATSAPP_INQUIRY_URL}
                  color="#25D366"
                />
                <ContactInfoCard
                  icon={Phone}
                  label="Call Us"
                  value={CONTACT.phone}
                  href="tel:+919945772061"
                  color="#E53935"
                />
                <ContactInfoCard
                  icon={Mail}
                  label="Email"
                  value={CONTACT.email}
                  href={`mailto:${CONTACT.email}`}
                  color="#1565C0"
                />
                <ContactInfoCard
                  icon={MapPin}
                  label="Visit Showroom"
                  value={CONTACT.address}
                  color="#43A047"
                />
              </div>

              {/* Business hours */}
              <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-brand-yellow" />
                  <span className="font-semibold text-sm text-brand-black">Business Hours</span>
                </div>
                <div className="space-y-1.5 text-sm">
                  {[
                    { day: 'Monday – Saturday', time: '9:00 AM – 7:00 PM' },
                    { day: 'Sunday',            time: '10:00 AM – 5:00 PM' },
                  ].map(({ day, time }) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-gray-500">{day}</span>
                      <span className="font-medium text-brand-black">{time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick WhatsApp CTA */}
              <a
                href={WHATSAPP_INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 w-full p-4 bg-[#25D366] text-white rounded-2xl font-semibold hover:bg-[#1da851] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 whatsapp-pulse"
              >
                <MessageCircle className="w-6 h-6 flex-shrink-0" />
                <div>
                  <div className="font-bold">Chat on WhatsApp</div>
                  <div className="text-white/70 text-xs font-normal">Fastest response · Usually within minutes</div>
                </div>
              </a>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                {CONTACT.mapEmbedUrl ? (
                  <iframe
                    src={CONTACT.mapEmbedUrl}
                    title="AKR PVC Panels Location"
                    className="w-full h-56"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="w-full h-56 bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center text-gray-400">
                    <MapPin className="w-8 h-8 mb-2" />
                    <p className="text-sm font-medium">Map will appear here</p>
                    <p className="text-xs mt-1">Add your Google Maps embed URL in constants.js</p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right: Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
                <h2 className="font-display text-2xl font-bold text-brand-black mb-1">Send an Inquiry</h2>
                <p className="text-gray-500 text-sm mb-6">
                  Fill in your details and we'll get back to you instantly on WhatsApp.
                </p>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
