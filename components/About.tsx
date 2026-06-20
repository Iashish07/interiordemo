'use client'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { useRef } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const
const BRASS = '#c08552'
const INK = '#f3ece2'

const up: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(5px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease: EASE } },
}
const stagger = (delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren } },
})

const PHILOSOPHY = [
  ['Bespoke Material Sourcing', 'Every Commission'],
  ['In-House Furniture Atelier', 'Custom Made'],
  ['Structural & Aesthetic Harmony', 'Signature'],
  ['End-to-End Project Management', 'All Clients'],
] as const

const STATS = [
  ['120', '+', 'Spaces\nStyled'],
  ['12', '+', 'Years in\nPractice'],
  ['40', '+', 'Press\nFeatures'],
  ['2', 'M+', 'Design\nAudience'],
] as const

const PRESS = ['Architectural Digest', 'Elle Decor India', 'Vogue Living', 'Grazia Home', 'Cosmopolitan'] as const

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const iy = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Manrope:wght@300;400;500&display=swap');
        .f-disp { font-family: 'Cormorant Garamond', serif; }
        .press-track { animation: scroll-x 26s linear infinite; }
        .press-track:hover { animation-play-state: paused; }
        @keyframes scroll-x { from { transform: translateX(0) } to { transform: translateX(-50%) } }
      `}</style>

      <section className="relative bg-[#1c1814] text-[#f3ece2] overflow-hidden" style={{ fontFamily: 'Manrope, sans-serif' }}>
        <div className="absolute top-[-80px] right-[-60px] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(192,133,82,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-[-60px] w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(243,236,226,0.02)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-[1480px] mx-auto px-5 md:px-[52px]">

          {/* Intro: thesis + philosophy */}
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
            className="pt-[clamp(72px,11vw,130px)] grid grid-cols-1 md:grid-cols-2 gap-[clamp(28px,5vw,80px)] items-start">
            <div>
              <motion.div variants={up} className="flex items-center gap-[14px] mb-[22px]">
                <div className="w-8 h-px bg-[#c08552] opacity-60 shrink-0" />
                <span className="text-[9px] tracking-[.46em] uppercase text-[#c08552]">The Studio</span>
              </motion.div>
              <motion.h2 variants={up} className="f-disp text-[clamp(46px,5.2vw,88px)] font-light leading-[.94] tracking-[-0.02em]">
                Design that<br />listens before<br />it <em className="italic text-[#c08552]">decides.</em>
              </motion.h2>
            </div>
            <motion.div variants={stagger(0.2)} className="md:pt-[clamp(0px,2vw,32px)]">
              <motion.p variants={up} className="text-[clamp(14px,1.05vw,16px)] leading-[1.95] text-[rgba(243,236,226,0.46)] font-light mb-[clamp(28px,4vw,44px)]">
                Founded by Sarjita Raiyani in Mumbai, the studio approaches every home and commercial space as a portrait of the people who live in it. Design decisions are drawn from how a space is actually used — then carried through material, furniture, and finish with the same discipline, from first sketch to final styling.
              </motion.p>
              <motion.div variants={stagger(0.3)} className="border-t border-[rgba(243,236,226,0.09)]">
                {PHILOSOPHY.map(([n, t]) => (
                  <motion.div key={n} variants={up}
                    className="group flex items-center justify-between py-[17px] border-b border-[rgba(243,236,226,0.05)] hover:border-[rgba(192,133,82,0.3)] transition-colors cursor-default">
                    <span className="f-disp text-[clamp(17px,1.5vw,22px)] font-light text-[rgba(243,236,226,0.46)] group-hover:text-[#f3ece2] transition-colors">{n}</span>
                    <span className="text-[8px] tracking-[.4em] uppercase text-[rgba(243,236,226,0.22)] group-hover:text-[#c08552] transition-colors">{t}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Featured project image + promise panel */}
          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE }} viewport={{ once: true, margin: '-40px' }}
            className="mt-[clamp(48px,8vw,96px)] grid grid-cols-1 md:grid-cols-[1fr_340px] items-stretch">
            <div ref={imgRef} className="relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
              <motion.img
                src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=85&w=2000&auto=format&fit=crop"
                alt="A Sarjita Raiyani Design Studio interior"
                className="absolute w-full object-cover object-[center_30%] will-change-transform"
                style={{ inset: '-6% 0', height: '112%', y: iy }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(28,24,20,0.25)_0%,transparent_60%,rgba(28,24,20,0.35)_100%)] z-[2]" />
              <div className="absolute bottom-[22px] left-[26px] z-[4] flex items-center gap-[10px]">
                <div className="w-[22px] h-px bg-[#c08552] opacity-55" />
                <span className="text-[9px] tracking-[.36em] uppercase text-[rgba(243,236,226,0.5)]">Residence, Bandra West</span>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, delay: 0.3, ease: EASE }} viewport={{ once: true }}
              className="flex flex-col border border-[rgba(243,236,226,0.09)] md:border-l-0 border-t-0 md:border-t">
              <div className="flex-1 p-[clamp(24px,3vw,36px)] bg-[rgba(243,236,226,0.025)] backdrop-blur-[20px] flex flex-col justify-center">
                <div className="text-[9px] tracking-[.42em] uppercase text-[#c08552] opacity-75 mb-4">Our Promise</div>
                <p className="f-disp text-[clamp(19px,1.9vw,26px)] font-light leading-[1.28] tracking-[-0.015em] mb-[18px]">
                  Not a look to copy —<br />a space <em className="italic text-[#c08552]">made</em> for you.
                </p>
                <span className="text-[9px] tracking-[.24em] uppercase text-[rgba(243,236,226,0.22)]">— Sarjita Raiyani</span>
              </div>
              <a href="#" className="flex items-center justify-between px-[clamp(22px,3vw,36px)] py-[17px] bg-[#c08552] hover:brightness-[1.08] transition-[filter] no-underline">
                <span className="text-[9px] tracking-[.34em] uppercase text-[#1c1814]">View Portfolio</span>
                <span className="text-[#1c1814] text-base leading-none">↗</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div variants={stagger(0.05)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
            className="mt-[clamp(44px,6vw,72px)] border-t border-[rgba(243,236,226,0.09)] pt-[clamp(32px,4vw,56px)] grid grid-cols-2 md:grid-cols-4 gap-3">
            {STATS.map(([n, s, d]) => (
              <motion.div key={d} variants={up} className="pr-4 border-r border-[rgba(243,236,226,0.055)] last:border-r-0 [&:nth-child(2)]:md:border-r-[rgba(243,236,226,0.055)] [&:nth-child(2)]:border-r-0">
                <div className="f-disp text-[clamp(36px,3.6vw,58px)] font-light leading-none mb-2">
                  {n}<sup className="text-[.42em] align-super text-[#c08552]">{s}</sup>
                </div>
                <div className="text-[9px] tracking-[.3em] uppercase text-[rgba(243,236,226,0.22)] leading-[1.65] whitespace-pre-line">{d}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* As-seen-in press marquee — signature device, distinct from a stat grid */}
        <div className="relative mt-[clamp(40px,5vw,64px)] py-[clamp(22px,3vw,32px)] border-t border-[rgba(243,236,226,0.09)] overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#1c1814] to-transparent z-[2] pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#1c1814] to-transparent z-[2] pointer-events-none" />
          <div className="press-track flex w-max items-center gap-[clamp(40px,6vw,80px)] whitespace-nowrap">
            {[...PRESS, ...PRESS].map((p, i) => (
              <span key={i} className="f-disp italic text-[clamp(18px,1.8vw,26px)] font-light text-[rgba(243,236,226,0.28)]">{p}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}