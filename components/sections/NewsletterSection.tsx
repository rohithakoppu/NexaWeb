'use client'

import Image from 'next/image'
import { useState } from 'react'
import { NL_IMG } from '@/lib/data'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    toast.success('Thank you for subscribing.')
    setEmail('')
  }

  return (
    <section className="relative overflow-hidden" style={{ background: '#1A0D0D' }}>

      {/* Real dark floral / perfume background photograph */}
      <div className="absolute inset-0">
        <Image
          src={NL_IMG}
          alt=""
          fill
          className="object-cover object-center opacity-[0.22]"
          sizes="100vw"
          aria-hidden
        />
        {/* Darken + warm tint */}
        <div className="absolute inset-0" style={{ background: 'rgba(18,8,8,0.70)' }} />
      </div>

      <div className="relative z-10 max-w-[540px] mx-auto px-6 py-20 lg:py-28 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-playfair text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal text-white leading-[1.22]"
        >
          Stay in the Scent of Luxury
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="font-inter text-[13px] text-white/55 mt-3 leading-[1.65]"
        >
          Subscribe to get exclusive offers, new arrivals, and scent stories.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col sm:flex-row gap-0"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 bg-white/8 border border-white/18 px-5 py-[14px] font-inter text-[13px] text-white placeholder:text-white/35 outline-none focus:border-rose-gold/50 transition-colors"
          />
          <button
            type="submit"
            className="bg-rose-gold text-white px-8 py-[14px] font-inter text-[10px] tracking-[0.20em] uppercase hover:bg-rose-dark transition-colors duration-300 whitespace-nowrap"
          >
            Subscribe
          </button>
        </motion.form>

      </div>
    </section>
  )
}
