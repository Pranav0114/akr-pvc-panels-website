import { motion } from 'framer-motion'
import { CheckCircle, Target, Eye, Award, Users, Zap, Heart, Quote } from 'lucide-react'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import SectionHeader from '../components/ui/SectionHeader'
import CTASection from '../components/home/CTASection'
import { STATS, DIRECTOR } from '../utils/constants'

const MILESTONES = [
  { year: '2014', title: 'Founded',       desc: 'Started with a small showroom and a big dream to make premium interiors accessible.' },
  { year: '2016', title: 'Expanded',      desc: 'Launched fluted panel range and expanded distribution across Karnataka.' },
  { year: '2019', title: 'UV Marble',     desc: 'Introduced our signature UV Marble Sheet collection to rave customer reviews.' },
  { year: '2022', title: '1000+ Projects',desc: 'Crossed 1,000 installations and expanded to serve 10+ states across India.' },
  { year: '2024', title: 'Premium Range', desc: 'Launched 2024 collection with 500+ new designs and enhanced UV protection.' },
]

const VALUES = [
  { icon: Award,  title: 'Quality First',    desc: 'Every panel goes through rigorous quality checks before leaving our facility.' },
  { icon: Users,  title: 'Customer-Centric', desc: 'Your satisfaction is our purpose. We go the extra mile on every project.' },
  { icon: Zap,    title: 'Innovation',        desc: 'We continuously source the latest designs and technology from global markets.' },
  { icon: Heart,  title: 'Integrity',         desc: 'Transparent pricing, honest advice and no hidden surprises. Always.' },
]

const COMMITMENTS = [
  'Strict quality control on every product batch',
  'Genuine materials — no compromise on specifications',
  'Professional installation guidance & support',
  'Post-installation service and warranty support',
  'Responsive customer care 7 days a week',
]

function PageHero() {
  return (
    <section className="relative pt-24 pb-16 bg-gradient-to-br from-white via-gray-50 to-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-brand-red/4 rounded-full blur-3xl translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-yellow/5 rounded-full blur-3xl -translate-x-1/3" />
      </div>
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-red/8 border border-brand-red/15 rounded-full text-brand-red text-sm font-semibold mb-5">
            About AKR PVC Panels
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-black leading-tight mb-5">
            Building Beautiful{' '}
            <span className="text-brand-red">Interiors</span>{' '}
            Since 2014
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            We started with a simple belief — that premium-quality interior panels should be accessible
            to everyone. A decade later, we're proud to be India's trusted panel brand.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function StatsBar() {
  return (
    <section className="py-10 bg-brand-black">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-white">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-gray-400 text-sm mt-1.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function DirectorMessage() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="relative rounded-3xl bg-gradient-to-br from-brand-black via-[#2a2a2a] to-brand-black overflow-hidden">

          {/* Background accent shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-yellow/8 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-brand-green/6 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

          {/* Thin brand stripe at top */}
          <div className="h-1 w-full bg-gradient-to-r from-brand-red via-brand-yellow to-brand-green" />

          <div className="relative z-10 grid lg:grid-cols-5 gap-0 items-stretch">

            {/* ── Photo column ── */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2 relative flex items-end justify-center p-8 lg:p-10 lg:border-r border-white/8"
            >
              {/* Photo frame */}
              <div className="relative w-full max-w-xs mx-auto">
                {/* Decorative ring */}
                <div className="absolute inset-0 rounded-2xl border-2 border-brand-red/30 translate-x-3 translate-y-3" />

                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-gradient-to-br from-gray-700 to-gray-900 shadow-2xl">
                  <img
                    src={DIRECTOR.photo}
                    alt={DIRECTOR.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                  {/* Fallback placeholder shown when image missing */}
                  <div
                    className="w-full h-full hidden flex-col items-center justify-center gap-3"
                    style={{ display: 'none' }}
                  >
                    <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center">
                      <span className="text-3xl font-display font-black text-white/50">
                        {DIRECTOR.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <p className="text-white/30 text-xs text-center px-4">
                      Drop director photo at<br />
                      <span className="font-mono text-white/40">/images/about/director.jpg</span>
                    </p>
                  </div>

                  {/* Gradient overlay at bottom */}
                  <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                {/* Name card pinned to bottom of photo */}
                <div className="absolute bottom-4 inset-x-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-3">
                  <p className="font-display font-bold text-white text-base leading-tight">{DIRECTOR.name}</p>
                  <p className="text-white/55 text-xs mt-0.5 tracking-wide">{DIRECTOR.designation}</p>
                  {/* Brand color dots */}
                  <div className="flex gap-1.5 mt-2">
                    {['#E53935', '#FBC02D', '#43A047'].map(c => (
                      <span key={c} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ── Quote column ── */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-3 flex flex-col justify-center p-8 lg:p-14"
            >
              {/* Label */}
              <span className="inline-flex items-center gap-2 text-brand-yellow text-xs font-semibold tracking-[0.2em] uppercase mb-8">
                <span className="w-6 h-px bg-brand-yellow" />
                A Message from Our Director
              </span>

              {/* Big decorative quote mark */}
              <Quote className="w-12 h-12 text-brand-red/40 mb-4 flex-shrink-0" strokeWidth={1.5} />

              {/* Quote text */}
              <motion.blockquote
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="font-display text-xl md:text-2xl lg:text-[1.65rem] font-semibold text-white leading-relaxed mb-8"
              >
                {DIRECTOR.quote}
              </motion.blockquote>

              {/* Divider */}
              <div className="w-16 h-0.5 bg-gradient-to-r from-brand-red to-brand-yellow mb-6" />

              {/* Signature area */}
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-display font-bold text-white text-base">{DIRECTOR.name}</p>
                  <p className="text-white/45 text-sm mt-0.5">{DIRECTOR.designation}, AKR PVC PANELS PVT.LTD.</p>
                </div>
              </div>

              {/* Bottom brand motto */}
              <div className="mt-10 pt-8 border-t border-white/8">
                <p className="text-white/25 text-xs tracking-[0.25em] uppercase font-medium">
                  Your Trust Is Our Hope
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}

function CompanyStory() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeader
              label="Our Story"
              labelColor="red"
              title="A Passion for"
              highlight="Premium Interiors"
              center={false}
            />
            <div className="space-y-4 mt-6 text-gray-500 leading-relaxed">
              <p>
                AKR PVC Panels was founded in 2014 by a team of interior design enthusiasts who were
                frustrated by the gap between affordable interiors and premium aesthetics. We believed
                there had to be a better way.
              </p>
              <p>
                We started sourcing the finest PVC panels, working directly with leading manufacturers
                to bring premium interior solutions to Indian homes and businesses at accessible prices.
                Our commitment to quality quickly built us a loyal customer base.
              </p>
              <p>
                Today, with over 5,000 projects completed and customers in 10+ states, we continue to
                expand our range and improve our service. Every product we offer is personally vetted
                by our team for quality, durability and aesthetic appeal.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 group"
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-brand-red/10 border-2 border-brand-red/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-red group-hover:border-brand-red transition-colors">
                    <span className="text-xs font-bold text-brand-red group-hover:text-white transition-colors">{m.year.slice(2)}</span>
                  </div>
                  {i < MILESTONES.length - 1 && <div className="w-px flex-1 mt-2 bg-gray-100" />}
                </div>
                <div className="pb-4">
                  <div className="font-semibold text-brand-black">{m.title} <span className="text-gray-400 text-sm font-normal">— {m.year}</span></div>
                  <div className="text-sm text-gray-500 mt-0.5 leading-relaxed">{m.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function MissionVision() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <SectionHeader
          label="Our Purpose"
          labelColor="green"
          title="Mission &"
          highlight="Vision"
          subtitle="Every decision we make is guided by a clear purpose — to make beautiful interiors accessible to everyone."
          className="mb-14"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              color: '#E53935',
              bg: '#FFF5F5',
              text: 'To provide premium-quality PVC panels, fluted panels and UV marble sheets that transform ordinary spaces into extraordinary interiors — at prices that make luxury accessible to every homeowner, interior designer and contractor in India.',
            },
            {
              icon: Eye,
              title: 'Our Vision',
              color: '#43A047',
              bg: '#F0FAF0',
              text: 'To become India\'s most trusted name in interior panel solutions, setting the benchmark for product quality, design innovation and customer service across every city and town in the country.',
            },
          ].map(({ icon: Icon, title, color, bg, text }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: bg }}>
                <Icon className="w-7 h-7" style={{ color }} />
              </div>
              <h3 className="font-display text-xl font-bold text-brand-black mb-3">{title}</h3>
              <p className="text-gray-500 leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CoreValues() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader
          label="What We Stand For"
          labelColor="yellow"
          title="Our Core"
          highlight="Values"
          className="mb-12"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl border border-gray-100 hover:border-brand-red/20 hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-brand-red/8 flex items-center justify-center mb-4 group-hover:bg-brand-red transition-colors">
                <v.icon className="w-6 h-6 text-brand-red group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display font-bold text-brand-black mb-2">{v.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function QualityCommitment() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeader
              label="Quality Promise"
              labelColor="red"
              title="Our Commitment to"
              highlight="Excellence"
              center={false}
            />
            <p className="text-gray-500 leading-relaxed mt-5 mb-7">
              Every AKR product is backed by our quality commitment. We inspect every batch,
              test every specification, and stand behind every product we sell.
            </p>
            <ul className="space-y-3">
              {COMMITMENTS.map((c, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 text-sm text-gray-600"
                >
                  <CheckCircle className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                  {c}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-100 to-gray-200 aspect-square max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27272f1a8c3f?auto=format&fit=crop&w=800&q=80"
                alt="Quality products"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.opacity = '0' }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-green/10 to-transparent" />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-4 shadow-xl"
            >
              <div className="font-display text-2xl font-bold text-brand-green">ISO</div>
              <div className="text-xs text-gray-500 font-medium">Certified Quality</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <main>
      <PageHero />
      <StatsBar />
      <DirectorMessage />
      <CompanyStory />
      <MissionVision />
      <CoreValues />
      <QualityCommitment />
      <CTASection />
    </main>
  )
}
