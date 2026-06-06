'use client'

import { motion } from 'framer-motion'
import { reviews } from '@/lib/data'

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-beige overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-12 lg:gap-20 items-start">

          {/* Left label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-1/2 lg:-translate-y-1/2"
          >
            <p className="section-label mb-4">Reviews</p>
            <h2 className="font-playfair text-4xl lg:text-5xl font-normal text-charcoal leading-tight max-w-xs">
              What Our
              <br />
              <span className="italic font-light text-taupe">Customers</span>
              <br />
              Say
            </h2>
            <div className="divider-gold mt-6" />
          </motion.div>

          {/* Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map(({ id, author, location, date, text, product }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-cream p-7 flex flex-col gap-5"
              >
                {/* Stars */}
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <span key={si} className="text-rose-gold text-xs">&#9733;</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="font-cormorant text-lg text-charcoal italic leading-relaxed flex-1">
                  &ldquo;{text}&rdquo;
                </p>

                {/* Product */}
                <p className="font-inter text-[9px] tracking-widest uppercase text-rose-gold">
                  {product}
                </p>

                {/* Author */}
                <div className="border-t border-border-light pt-4">
                  <p className="font-inter text-sm font-medium text-charcoal">{author}</p>
                  <p className="font-inter text-xs text-muted mt-0.5">{location} · {date}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
