import { Link } from 'react-router-dom'
import {
  Phone, Mail, MapPin, MessageCircle,
  Instagram, Facebook, Youtube, ArrowRight,
} from 'lucide-react'
import {
  CONTACT, NAV_LINKS, PRODUCTS,
  WHATSAPP_INQUIRY_URL,
} from '../../utils/constants'
import BrandLogo from '../ui/BrandLogo'

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook,  href: '#', label: 'Facebook'  },
  { icon: Youtube,   href: '#', label: 'YouTube'   },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-black text-white">
      {/* Top accent stripe */}
      <div className="h-1 bg-gradient-to-r from-brand-red via-brand-yellow to-brand-green" />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* ── Brand column ── */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5 group">
              {/* dark=true → company name and tagline turn white */}
              <BrandLogo size="sm" dark showTagline />
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Premium interior panel solutions for modern homes, offices and commercial spaces.
              Quality you can see, durability you can trust.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center hover:bg-brand-red transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h3 className="font-display font-semibold text-base text-white mb-5 tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm group"
                  >
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Products ── */}
          <div>
            <h3 className="font-display font-semibold text-base text-white mb-5 tracking-wide">
              Our Products
            </h3>
            <ul className="space-y-3">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products#${product.id}`}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm group"
                  >
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/gallery"  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm group">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  Installation Gallery
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm group">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  Download Catalog
                </Link>
              </li>
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h3 className="font-display font-semibold text-base text-white mb-5 tracking-wide">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:+919945772061" className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group">
                  <Phone   className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-brand-red transition-colors" />
                  <span className="text-sm">{CONTACT.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group">
                  <Mail    className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-brand-red transition-colors" />
                  <span className="text-sm break-all">{CONTACT.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <MapPin  className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{CONTACT.address}</span>
                </div>
              </li>
            </ul>

            <a
              href={WHATSAPP_INQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-xl hover:bg-[#1da851] transition-colors whatsapp-pulse"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {year} AKR PVC PANELS PVT.LTD. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs tracking-wide">
            PVC Panels · Fluted Panels · UV Marble Sheets
          </p>
        </div>
      </div>
    </footer>
  )
}
