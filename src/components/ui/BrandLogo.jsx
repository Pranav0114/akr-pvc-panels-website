/**
 * BrandLogo — renders the AKR brand identity as styled text.
 * Works on any background; no image dependency.
 *
 * Props:
 *  size       — 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *  dark       — true = white company name / tagline (for dark backgrounds)
 *  showTagline — show "YOUR TRUST IS OUR HOPE" line (default true)
 *  center     — center-align all lines (default false)
 *  className
 */
export default function BrandLogo({
  size = 'md',
  dark = false,
  showTagline = true,
  center = false,
  className = '',
}) {
  const sizeMap = {
    xs:  { akr: 'text-2xl',   name: 'text-[9px]',   tag: 'text-[7.5px]', gap: 'mt-0.5' },
    sm:  { akr: 'text-3xl',   name: 'text-[10px]',  tag: 'text-[8.5px]', gap: 'mt-0.5' },
    md:  { akr: 'text-4xl',   name: 'text-xs',      tag: 'text-[10px]',  gap: 'mt-1'   },
    lg:  { akr: 'text-5xl',   name: 'text-sm',      tag: 'text-[11px]',  gap: 'mt-1'   },
    xl:  { akr: 'text-7xl',   name: 'text-base',    tag: 'text-xs',      gap: 'mt-1.5' },
    '2xl': { akr: 'text-9xl', name: 'text-xl',      tag: 'text-sm',      gap: 'mt-2'   },
  }

  const s = sizeMap[size] || sizeMap.md
  const align    = center ? 'items-center text-center' : 'items-start'
  const nameClr  = dark ? 'text-white'     : 'text-brand-black'
  const tagClr   = dark ? 'text-white/50'  : 'text-gray-400'

  return (
    <div className={`flex flex-col ${align} select-none leading-none ${className}`}>

      {/* ── A K R — each letter in its brand colour ── */}
      <div className={`font-display font-black tracking-tight leading-none ${s.akr}`}>
        <span style={{ color: '#E53935' }}>A</span>
        <span style={{ color: '#FBC02D' }}>K</span>
        <span style={{ color: '#43A047' }}>R</span>
      </div>

      {/* ── PVC PANELS PVT.LTD. ── */}
      <div
        className={`font-bold tracking-[0.14em] leading-snug ${s.name} ${nameClr} ${s.gap}`}
        style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
      >
        PVC PANELS PVT.LTD.
      </div>

      {/* ── Tagline (optional) ── */}
      {showTagline && (
        <div
          className={`font-medium tracking-[0.18em] uppercase leading-snug ${s.tag} ${tagClr} mt-0.5`}
          style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
        >
          Your Trust Is Our Hope
        </div>
      )}
    </div>
  )
}
