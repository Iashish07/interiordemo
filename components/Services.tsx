'use client'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { useState } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const

const up: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(5px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease: EASE } },
}
const stagger = (delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren } },
})

const SERVICES = [
  {
    n: '01',
    title: 'Residential Interiors',
    desc: 'Full-home transformations — from structural layout to the last cushion, tailored to how a family actually lives.',
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=85&w=1400&auto=format&fit=crop',
  },
  {
    n: '02',
    title: 'Commercial & Hospitality',
    desc: 'Retail, F&B, and office interiors designed to carry a brand\u2019s identity into physical space.',
    img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=85&w=1400&auto=format&fit=crop',
  },
  {
    n: '03',
    title: 'Custom Furniture & Styling',
    desc: 'In-house atelier pieces, sourced finishes, and final styling — nothing off the shelf.',
    img: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?q=85&w=1400&auto=format&fit=crop',
  },
  {
    n: '04',
    title: 'Space Planning & Lighting',
    desc: 'The unseen architecture of a room — flow, proportion, and light, resolved before a single finish is chosen.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=1400&auto=format&fit=crop',
  },
  {
    n: '05',
    title: 'Art Direction & Consulting',
    desc: 'Editorial shoots, brand collaborations, and creative direction for clients who live in front of the camera too.',
    img: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=85&w=1400&auto=format&fit=crop',
  },
] as const

export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Manrope:wght@300;400;500&display=swap');
        .f-disp { font-family: 'Cormorant Garamond', serif; }
      `}</style>

      <section className="relative bg-[#1c1814] text-[#f3ece2] overflow-hidden" style={{ fontFamily: 'Manrope, sans-serif' }}>
        <div className="absolute top-[10%] left-[-80px] w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(192,133,82,0.06)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-[1480px] mx-auto px-5 md:px-[52px] py-[clamp(72px,11vw,130px)]">

          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
            className="flex items-end justify-between flex-wrap gap-8 mb-[clamp(40px,6vw,72px)]">
            <div>
              <motion.div variants={up} className="flex items-center gap-[14px] mb-[22px]">
                <div className="w-8 h-px bg-[#c08552] opacity-60 shrink-0" />
                <span className="text-[9px] tracking-[.46em] uppercase text-[#c08552]">What We Do</span>
              </motion.div>
              <motion.h2 variants={up} className="f-disp text-[clamp(42px,4.8vw,76px)] font-light leading-[.95] tracking-[-0.02em]">
                Five disciplines,<br />one point of <em className="italic text-[#c08552]">view.</em>
              </motion.h2>
            </div>
            <motion.p variants={up} className="text-[clamp(13px,1vw,15px)] leading-[1.9] text-[rgba(243,236,226,0.46)] font-light max-w-[320px]">
              Every commission draws on the same set of capabilities, scaled to the space — a single room or an entire address.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-[clamp(24px,4vw,56px)] items-start">
            <motion.div variants={stagger(0.15)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
              className="border-t border-[rgba(243,236,226,0.09)]">
              {SERVICES.map((s, i) => (
                <motion.div
                  key={s.n}
                  variants={up}
                  onMouseEnter={() => setActive(i)}
                  className="group relative flex items-baseline gap-6 py-[clamp(20px,2.8vw,30px)] border-b border-[rgba(243,236,226,0.09)] cursor-default transition-colors"
                >
                  <span className="f-disp text-[13px] font-light text-[#c08552] opacity-70 shrink-0 w-7">{s.n}</span>
                  <div className="flex-1">
                    <h3 className="f-disp text-[clamp(24px,2.6vw,38px)] font-light leading-[1.05] tracking-[-0.01em] text-[rgba(243,236,226,0.5)] group-hover:text-[#f3ece2] transition-colors mb-2">
                      {s.title}
                    </h3>
                    <p className="md:hidden text-[13px] leading-[1.8] text-[rgba(243,236,226,0.4)] font-light max-w-[460px]">{s.desc}</p>
                    <p className="hidden md:block text-[13px] leading-[1.8] text-[rgba(243,236,226,0.3)] group-hover:text-[rgba(243,236,226,0.46)] transition-colors font-light max-w-[460px]">
                      {s.desc}
                    </p>
                  </div>
                  <span className="hidden md:inline text-[#c08552] text-base leading-none opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">↗</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Signature element: image swaps to match the hovered discipline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }} viewport={{ once: true }}
              className="hidden md:block sticky top-[120px] relative overflow-hidden border border-[rgba(243,236,226,0.09)]"
              style={{ aspectRatio: '4/5' }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={SERVICES[active].img}
                  alt={SERVICES[active].title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(28,24,20,0.75)_100%)]" />
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between">
                <span className="text-[9px] tracking-[.36em] uppercase text-[rgba(243,236,226,0.55)]">{SERVICES[active].n} / 05</span>
                <span className="f-disp italic text-[15px] font-light text-[#f3ece2]">{SERVICES[active].title}</span>
              </div>
            </motion.div>
          </div>

        </div>
      </section>
    </>
  )
}