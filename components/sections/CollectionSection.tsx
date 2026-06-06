'use client'

import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/data'

export default function CollectionSection() {
  const featured = products.slice(0, 5)

  return (
    <section className="py-20 lg:py-28 bg-white border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* ── Header — exact reference typography ── */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-inter text-[10px] tracking-[0.22em] uppercase text-rose-gold mb-4"
          >
            Our Collection
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal text-charcoal"
          >
            Find Your Signature Scent
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant text-lg text-muted italic mt-2"
          >
            Handcrafted fragrances for every mood and moment.
          </motion.p>
        </div>

        {/* ── 5-Column Grid — exact reference layout ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-10">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 text-center"
        >
          <Link
            href="/collection"
            className="inline-flex items-center gap-3 border border-charcoal text-charcoal font-inter text-[11px] tracking-[0.18em] uppercase px-8 py-[13px] transition-all duration-300 hover:bg-charcoal hover:text-white group"
          >
            View All Fragrances
            <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
