'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { HERO_IMG } from '@/lib/data'
import { useRef, useState } from 'react'

// Fallback if local /hero.jpg hasn't been added yet
const FALLBACK = 'https://live.staticflickr.com/65535/49988780508_5ea296226e_k.jpg'

const STAGGER = {
  hidden:  { opacity: 0, y: 24 },
  visible: (d: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: d },
  }),
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [imgSrc, setImgSrc] = useState(HERO_IMG)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY  = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '5%'])

  return (
    <section ref={ref} className="relative min-h-[100dvh] overflow-hidden flex items-stretch bg-white">

      {/* ════════════════════════════════════════════
          LEFT — editorial text column
      ════════════════════════════════════════════ */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex flex-col justify-center w-full lg:w-[46%] bg-white px-8 sm:px-12 lg:px-14 xl:px-20 pt-28 pb-16 lg:pt-0 lg:pb-0"
      >
        {/* ── Inner wrapper: moved down slightly per user request ── */}
        <div className="lg:translate-y-10">

          {/* Eyebrow */}
          <motion.p
            variants={STAGGER} initial="hidden" animate="visible" custom={0.05}
            className="font-inter text-[10px] tracking-[0.26em] uppercase text-[#D4A574] mb-6"
          >
            Crafted to Inspire
          </motion.p>

          {/* H1 — bold, large, exactly as reference */}
          <motion.h1
            variants={STAGGER} initial="hidden" animate="visible" custom={0.18}
            className="font-playfair text-[clamp(2.6rem,5.2vw,4.4rem)] font-bold text-[#2C2C2C] leading-[1.09] tracking-tight"
          >
            Scents That<br />
            Leave a Lasting<br />
            Impression
          </motion.h1>

          {/* Gold rule */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 48, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="h-[2px] bg-[#D4A574] mt-5"
          />

          {/* Description */}
          <motion.p
            variants={STAGGER} initial="hidden" animate="visible" custom={0.48}
            className="mt-5 font-inter text-[13.5px] text-[#7A7A7A] leading-[1.80] max-w-[380px]"
          >
            Luxury fragrances made with the finest ingredients to evoke
            elegance, confidence and unforgettable memories.
          </motion.p>

          {/* CTA button */}
          <motion.div
            variants={STAGGER} initial="hidden" animate="visible" custom={0.62}
            className="mt-8"
          >
            <Link
              href="/collection"
              className="inline-flex items-center gap-3 bg-[#2C2C2C] text-white font-inter text-[10.5px] font-medium tracking-[0.20em] uppercase px-8 py-[14px] transition-all duration-300 hover:bg-[#D4A574] group"
            >
              Discover Collection
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={STAGGER} initial="hidden" animate="visible" custom={0.76}
            className="mt-12 flex items-center gap-10 border-t border-[rgba(139,125,107,0.14)] pt-6"
          >
            {[
              { v: '6+',   l: 'Signature Scents' },
              { v: '100%', l: 'Natural Ingredients' },
              { v: '50K+', l: 'Happy Customers' },
            ].map(({ v, l }) => (
              <div key={l}>
                <p className="font-playfair text-[1.3rem] font-semibold text-[#2C2C2C]">{v}</p>
                <p className="font-inter text-[9px] tracking-[0.18em] uppercase text-[#8B7D6B] mt-0.5">{l}</p>
              </div>
            ))}
          </motion.div>

        </div>
      </motion.div>

      {/* ════════════════════════════════════════════
          RIGHT — real perfume campaign photograph
      ════════════════════════════════════════════ */}
      <div className="hidden lg:block relative lg:w-[54%] overflow-hidden">
        <motion.div
          style={{ y: imgY }}
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1,    opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={imgSrc}
            alt="NEXAWEB Rose Noir — luxury eau de parfum"
            fill
            priority
            className="object-cover object-center"
            sizes="55vw"
            onError={() => setImgSrc(FALLBACK)}
          />
          {/* Left edge fade into white panel */}
          <div
            className="absolute inset-y-0 left-0 w-24 pointer-events-none"
            style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.60), transparent)' }}
          />
          {/* Subtle warm tint to harmonise with brand palette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'rgba(245,241,237,0.06)' }}
          />
        </motion.div>

        {/* Floating product badge */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-[14%] left-10 bg-white/94 backdrop-blur-sm shadow-[0_8px_40px_rgba(44,44,44,0.12)] px-5 py-4"
          style={{ border: '1px solid rgba(255,255,255,0.5)' }}
        >
          <p className="font-inter text-[8px] tracking-[0.26em] uppercase text-[#D4A574] mb-1.5">Bestseller</p>
          <p className="font-playfair text-[15px] font-semibold text-[#2C2C2C] leading-none">Rose Noir</p>
          <p className="font-inter text-[11px] text-[#8B7D6B] mt-1">Eau de Parfum · $89.00</p>
        </motion.div>
      </div>

      {/* Mobile — faint image behind */}
      <div className="lg:hidden absolute inset-0 -z-10">
        <Image
          src={imgSrc}
          alt="" fill
          className="object-cover object-right opacity-[0.12]"
          sizes="100vw" aria-hidden
          onError={() => setImgSrc(FALLBACK)}
        />
      </div>
      <div
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.97) 55%, rgba(255,255,255,0.80) 100%)' }}
      />

    </section>
  )
}
