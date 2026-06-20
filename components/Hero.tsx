'use client'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1] as const
const NAV = ['Portfolio', 'Studio', 'Press', 'Contact'] as const

// Material palette featured across Sarjita Raiyani's projects —
// the signature device replacing a generic stat card.
const SWATCHES = [
  { name: 'Limewash Plaster', hex: '#cdb89a' },
  { name: 'Burnished Brass', hex: '#a9763f' },
  { name: 'Smoked Teak', hex: '#5b4330' },
  { name: 'Honed Terrazzo', hex: '#e7ded0' },
]

const up: Variants = {
  hidden: { opacity: 0, y: 34, filter: 'blur(5px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease: EASE } },
}
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
}

export default function Hero() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 600], [0, 60])
  const fade = useTransform(scrollY, [0, 380], [1, 0])

  useEffect(() => {
    return scrollY.on('change', v => setScrolled(v > 40))
  }, [scrollY])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Manrope:wght@300;400;500&display=swap');
        .f-disp { font-family: 'Cormorant Garamond', serif; }
        .f-util { font-family: 'Manrope', sans-serif; }
        .swatch-rail::before { content:''; position:absolute; left:0; top:0; bottom:0; width:1px; background:rgba(243,236,226,0.12); }
        .nav-cta-fill { position:relative; overflow:hidden; }
        .nav-cta-fill::before { content:''; position:absolute; inset:0; background:#f3ece2; transform:scaleX(0); transform-origin:left; transition:transform .45s ease; }
        .nav-cta-fill:hover::before { transform:scaleX(1); }
        .nav-cta-fill:hover span { color:#1c1814; }
        .ghost-ring { width:34px; height:34px; border:1px solid rgba(243,236,226,0.3); transition:all .4s ease; }
        .ghost-btn:hover .ghost-ring { width:44px; border-color:#c08552; }
        .swatch-dot { transition: transform .4s ease; }
        .swatch-item:hover .swatch-dot { transform: scale(1.18); }
        .scroll-tick { animation: tick 2.4s ease-in-out infinite; }
        @keyframes tick { 0%{ transform: translateY(-6px); opacity:0 } 35%{ opacity:1 } 100%{ transform: translateY(14px); opacity:0 } }
      `}</style>

      {open && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#1c1814] flex flex-col p-6 sm:p-10 f-util"
          initial={{ x: '100%' }} animate={{ x: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="flex justify-between items-center mb-12">
            <div className="flex flex-col gap-1">
              <span className="f-disp italic text-[20px] font-light tracking-wide text-[#f3ece2]">Sarjita Raiyani</span>
              <span className="text-[8px] tracking-[.45em] uppercase text-[#c08552] opacity-80">Design Studio · Mumbai</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-[#f3ece2]"><X size={20} /></button>
          </div>
          <ul className="flex flex-col gap-1 list-none">
            {['Home', ...NAV].map((l, i) => (
              <motion.li key={l} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                <a href="#" onClick={() => setOpen(false)}
                  className="f-disp italic text-[clamp(34px,9vw,50px)] font-light text-[rgba(243,236,226,0.4)] block py-3 border-b border-[rgba(243,236,226,0.09)] hover:text-[#f3ece2] transition-colors">
                  {l}
                </a>
              </motion.li>
            ))}
          </ul>
          <div className="mt-auto text-[10px] tracking-[.3em] uppercase text-[rgba(243,236,226,0.22)]">Bandra West · Mumbai · By Appointment</div>
        </motion.div>
      )}

      <section className="relative h-svh min-h-[680px] bg-[#1c1814] overflow-hidden f-util text-[#f3ece2]">
        <motion.div style={{ y: imgY }}
          className="absolute inset-[-8%] bg-[url('https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?q=85&w=2400&auto=format&fit=crop')] bg-cover bg-[center_42%] will-change-transform" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(28,24,20,0.96)_0%,rgba(28,24,20,0.74)_42%,rgba(28,24,20,0.4)_68%,rgba(28,24,20,0.66)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(192,133,82,0.08)_0%,transparent_55%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[38%] bg-gradient-to-t from-[#1c1814] to-transparent" />

        <motion.header
          initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
          className={`absolute top-0 left-0 w-full z-40 transition-all duration-500 ${scrolled ? 'bg-[rgba(28,24,20,0.92)] backdrop-blur-[18px]' : ''}`}>
          <div className="max-w-[1480px] mx-auto px-5 md:px-[52px] py-6 md:py-7 flex items-center justify-between">
            <div className="flex flex-col gap-[3px] cursor-pointer">
              <span className="f-disp italic text-[21px] font-light tracking-[.02em]">Sarjita Raiyani</span>
              <span className="text-[8px] tracking-[.48em] uppercase text-[#c08552] opacity-80">Bespoke Interiors · Mumbai</span>
            </div>
            <nav className="hidden md:block">
              <ul className="flex items-center gap-9 list-none">
                {NAV.map(l => (
                  <li key={l}><a href="#" className="text-[10px] tracking-[.26em] uppercase text-[rgba(243,236,226,0.42)] hover:text-[#f3ece2] transition-colors no-underline">{l}</a></li>
                ))}
              </ul>
            </nav>
            <button className="nav-cta-fill hidden md:flex items-center px-6 py-[11px] border border-[rgba(192,133,82,0.4)] text-[#f3ece2] f-util text-[9px] tracking-[.3em] uppercase cursor-pointer transition-colors">
              <span className="relative z-10 transition-colors">Book a Consultation</span>
            </button>
            <button onClick={() => setOpen(true)} className="md:hidden border border-[rgba(243,236,226,0.09)] p-[9px] text-[#f3ece2]"><Menu size={18} /></button>
          </div>
        </motion.header>

        <motion.div style={{ opacity: fade }} className="relative z-20 h-full flex items-end pb-[clamp(60px,9vh,104px)]">
          <div className="max-w-[1480px] mx-auto w-full px-5 md:px-[52px] grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-10">
            <motion.div variants={stagger} initial="hidden" animate="show">
              <motion.div variants={up} className="flex items-center gap-[14px] mb-[22px]">
                <div className="w-8 h-px bg-[#c08552] opacity-60 shrink-0" />
                <span className="text-[9px] tracking-[.46em] uppercase text-[#c08552]">Interiors · Space Planning · Bespoke Furniture</span>
              </motion.div>
              <motion.h1 variants={up} className="f-disp text-[clamp(48px,6vw,92px)] font-light leading-[.96] tracking-[-0.01em] mb-7">
                Spaces that hold<br /><em className="italic text-[#c08552]">your story</em>, quietly.
              </motion.h1>
              <motion.p variants={up} className="text-[clamp(13px,1vw,15px)] leading-[1.95] text-[rgba(243,236,226,0.46)] font-light max-w-[420px] mb-11">
                Sarjita Raiyani Design Studio crafts homes and commercial interiors around how you actually live — considered material, custom-made furniture, and structural harmony from first sketch to final styling.
              </motion.p>
              <motion.div variants={up} className="flex items-center gap-7 flex-wrap">
                <button className="px-9 py-4 bg-[#c08552] text-[#1c1814] f-util text-[9px] tracking-[.32em] uppercase cursor-pointer transition-[filter] hover:brightness-110 border-none">
                  Start Your Project
                </button>
                <button className="ghost-btn flex items-center gap-3 bg-transparent border-none text-[rgba(243,236,226,0.46)] f-util text-[10px] tracking-[.24em] uppercase cursor-pointer hover:text-[#f3ece2] transition-colors p-0">
                  <span className="ghost-ring rounded-full" />View Portfolio
                </button>
              </motion.div>
            </motion.div>

            {/* Signature element: material swatch rail, standing in for the
                designer's own palette of finishes rather than a stat card */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.85, ease: EASE }}
              className="swatch-rail hidden md:block relative pl-7">
              <div className="text-[9px] tracking-[.42em] uppercase text-[#c08552] opacity-75 mb-5">Signature Materials</div>
              <div className="flex flex-col gap-4">
                {SWATCHES.map(s => (
                  <div key={s.name} className="swatch-item flex items-center gap-4">
                    <span className="swatch-dot w-[22px] h-[22px] rounded-full shrink-0 border border-[rgba(243,236,226,0.18)]" style={{ background: s.hex }} />
                    <span className="text-[11px] tracking-[.1em] uppercase text-[rgba(243,236,226,0.5)] whitespace-nowrap">{s.name}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7 pt-5 border-t border-[rgba(243,236,226,0.09)] text-[10px] leading-[1.8] text-[rgba(243,236,226,0.32)] max-w-[180px]">
                Sourced and finished in-house for every commission.
              </div>
            </motion.div>
          </div>
        </motion.div>

        <div className="hidden md:flex absolute bottom-9 left-1/2 -translate-x-1/2 z-30 flex-col items-center gap-[9px]">
          <span className="text-[8px] tracking-[.42em] uppercase text-[rgba(243,236,226,0.22)]">Scroll</span>
          <div className="w-px h-[44px] bg-[rgba(243,236,226,0.1)] relative overflow-hidden">
            <div className="scroll-tick absolute w-px h-[14px] bg-[#c08552]" />
          </div>
        </div>
      </section>
    </>
  )
}