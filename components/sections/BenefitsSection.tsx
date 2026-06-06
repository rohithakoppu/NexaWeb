'use client'

import { motion } from 'framer-motion'

/* Reference shows thin line-art icons — use inline SVGs for exact match */
function IconLeaf() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M14 3 C6 5 3 12 5 20 C7 26 14 26 14 26 C14 26 21 20 22 13 C23 6 18 2 14 3Z" stroke="#8B7D6B" strokeWidth="1.2" fill="none"/>
      <path d="M14 26 C14 20 12 14 14 3" stroke="#8B7D6B" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}
function IconClock() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M8 2 C8 6 10 8 14 8 C18 8 20 6 20 2" stroke="#8B7D6B" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      <rect x="10" y="8" width="8" height="16" rx="4" stroke="#8B7D6B" strokeWidth="1.2" fill="none"/>
      <line x1="14" y1="12" x2="14" y2="18" stroke="#8B7D6B" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  )
}
function IconDiamond() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M14 3 L25 11 L14 25 L3 11 Z" stroke="#8B7D6B" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
      <path d="M3 11 L14 14 L25 11" stroke="#8B7D6B" strokeWidth="1" fill="none" strokeLinejoin="round"/>
    </svg>
  )
}
function IconHeart() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M14 23 C14 23 3 16 3 9 C3 5.5 5.5 3 8.5 3 C11 3 13 5 14 6.5 C15 5 17 3 19.5 3 C22.5 3 25 5.5 25 9 C25 16 14 23 14 23Z" stroke="#8B7D6B" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
    </svg>
  )
}

const ITEMS = [
  { Icon: IconLeaf,    title: 'Premium Ingredients',  text: 'We source the finest natural ingredients from around the world.' },
  { Icon: IconClock,   title: 'Long Lasting',          text: 'Our fragrances are crafted to last all day and leave a memorable trail.' },
  { Icon: IconDiamond, title: 'Luxury Experience',     text: 'Elegant packaging and premium quality for a truly luxurious feel.' },
  { Icon: IconHeart,   title: 'Cruelty Free',          text: "We never test on animals. Beauty that's ethical and responsible." },
]

export default function BenefitsSection() {
  return (
    <section className="py-18 lg:py-24 bg-white border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-inter text-[10px] tracking-[0.22em] uppercase text-charcoal text-center mb-12"
        >
          Why Choose NEXAWEB
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {ITEMS.map(({ Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.10, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-4 transition-transform duration-300 group-hover:-translate-y-1">
                <Icon />
              </div>
              <h3 className="font-inter text-[12.5px] font-semibold text-charcoal mb-2 tracking-wide">
                {title}
              </h3>
              <p className="font-inter text-[12.5px] text-muted leading-[1.70]">
                {text}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
