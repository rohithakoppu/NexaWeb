'use client'

import Image from 'next/image'
import { STORY_IMG } from '@/lib/data'
import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useState } from 'react'

const FALLBACK = 'https://live.staticflickr.com/690/23528359045_013649bc3c_h.jpg'

export default function StorySection() {
  const [imgSrc, setImgSrc] = useState(STORY_IMG)

  return (
    <section className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">

        {/* ── Left — story photograph ── */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-[52vh] lg:min-h-[68vh] overflow-hidden bg-[#EDD5C0]"
        >
          <Image
            src={imgSrc}
            alt="The art of fine fragrance — NEXAWEB atelier"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
            onError={() => setImgSrc(FALLBACK)}
          />
          {/* Subtle right-edge blend into text panel */}
          <div
            className="absolute inset-y-0 right-0 w-16 pointer-events-none"
            style={{ background: 'linear-gradient(to left, rgba(255,255,255,0.15), transparent)' }}
          />
        </motion.div>

        {/* ── Right — editorial text ── */}
        <div className="bg-white flex items-center border-l border-gray-100">
          <div className="px-10 lg:px-14 xl:px-16 py-16 max-w-[480px]">

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-inter text-[10px] tracking-[0.24em] uppercase text-[#D4A574] mb-5"
            >
              Our Story
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.10, ease: [0.16, 1, 0.3, 1] }}
              className="font-playfair text-[clamp(1.75rem,3vw,2.6rem)] font-normal text-[#2C2C2C] leading-[1.20]"
            >
              The Art of Fine Fragrance
            </motion.h2>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="h-[2px] bg-[#D4A574] mt-5 mb-5"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="font-inter text-[13.5px] text-[#7A7A7A] leading-[1.80]"
            >
              At NEXAWEB, we believe fragrance is more than a scent — it&apos;s
              an expression of who you are. Each bottle is thoughtfully crafted
              using rare ingredients and timeless techniques to bring you luxury
              in every spray.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8"
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-3 bg-[#2C2C2C] text-white font-inter text-[10.5px] tracking-[0.20em] uppercase px-8 py-[13px] transition-all duration-300 hover:bg-[#D4A574] group"
              >
                Learn More
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  )
}
