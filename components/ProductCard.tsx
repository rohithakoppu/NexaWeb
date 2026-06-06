'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Heart } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useCartStore } from '@/lib/store'
import type { Product } from '@/lib/data'

type Props = {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addItem, toggleWishlist, isInWishlist } = useCartStore()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id, slug: product.slug, name: product.name,
      price: product.price, image: product.image,
      volume: product.volume[0], quantity: 1,
    })
    toast.success(`${product.name} added to cart`)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: index * 0.07 }}
    >
      <Link href={`/product/${product.slug}`} className="group block">

        {/* ── Image — 3:4 ratio for portrait bottle photos ── */}
        <div
          className="relative overflow-hidden bg-white"
          style={{ aspectRatio: '3/4' }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-3 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 20vw"
          />

          {/* Badges */}
          {(product.isBestseller || product.isNew) && (
            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
              {product.isBestseller && (
                <span className="font-inter text-[8px] tracking-[0.18em] uppercase bg-[#2C2C2C] text-white px-2.5 py-[3px]">
                  Bestseller
                </span>
              )}
              {product.isNew && (
                <span className="font-inter text-[8px] tracking-[0.18em] uppercase bg-[#D4A574] text-white px-2.5 py-[3px]">
                  New
                </span>
              )}
            </div>
          )}

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={`absolute top-2.5 right-2.5 z-10 w-7 h-7 flex items-center justify-center bg-white/90 shadow-[0_1px_6px_rgba(44,44,44,0.12)] transition-all duration-200 ${
              inWishlist ? 'text-[#D4A574]' : 'text-[#8B7D6B]/70 hover:text-[#D4A574]'
            }`}
            aria-label="Wishlist"
          >
            <Heart size={12} weight={inWishlist ? 'fill' : 'light'} />
          </button>

          {/* Hover quick-add */}
          <div className="absolute bottom-0 inset-x-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-20">
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#2C2C2C] text-white font-inter text-[9.5px] tracking-[0.18em] uppercase py-3 hover:bg-[#D4A574] transition-colors duration-300"
            >
              Add to Cart
            </button>
          </div>
        </div>

        {/* ── Text info ── */}
        <div className="pt-3.5 pb-1 text-center">
          <h3 className="font-inter text-[11px] font-semibold tracking-[0.16em] uppercase text-[#2C2C2C] group-hover:text-[#D4A574] transition-colors duration-300 leading-tight">
            {product.name}
          </h3>
          <p className="font-inter text-[12.5px] text-[#2C2C2C]/75 mt-[5px]">
            ${product.price.toFixed(2)}
          </p>
          <div className="mt-[5px] flex items-center justify-center gap-1.5">
            <span className="font-inter text-[9.5px] tracking-[0.16em] uppercase text-[#D4A574]">Shop Now</span>
            <ArrowRight size={9} className="text-[#D4A574] transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>

      </Link>
    </motion.div>
  )
}
