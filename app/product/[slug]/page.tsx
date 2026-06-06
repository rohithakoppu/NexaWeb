'use client'

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  Star,
  Leaf,
  Timer,
  Certificate,
} from '@phosphor-icons/react'
import toast from 'react-hot-toast'
import { products } from '@/lib/data'
import { useCartStore } from '@/lib/store'
import ProductCard from '@/components/ProductCard'

type Props = { params: Promise<{ slug: string }> }

export default function ProductPage({ params }: Props) {
  const { slug } = use(params)

  // All hooks called unconditionally at top level
  const { addItem, toggleWishlist, isInWishlist } = useCartStore()
  const [activeImg, setActiveImg] = useState(0)
  const [selectedVolume, setSelectedVolume] = useState<string | null>(null)
  const [qty, setQty] = useState(1)
  const [openTab, setOpenTab] = useState<'notes' | 'ingredients' | 'details'>('notes')

  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return (
      <div className="min-h-[100dvh] bg-cream pt-28 pb-20 flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-playfair text-3xl text-charcoal mb-4">Product not found</h1>
        <Link href="/collection" className="btn-primary inline-flex">Back to Collection</Link>
      </div>
    )
  }

  const volume = selectedVolume ?? product.volume[0]
  const inWishlist = isInWishlist(product.id)
  const related = products.filter((p) => p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      volume,
      quantity: qty,
    })
    toast.success(`${product.name} added to cart`)
  }

  return (
    <div className="min-h-[100dvh] bg-cream pt-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-10">
          <Link
            href="/collection"
            className="flex items-center gap-2 font-inter text-[10px] tracking-widest uppercase text-muted hover:text-charcoal transition-colors"
          >
            <ArrowLeft size={12} weight="light" /> Collection
          </Link>
          <span className="text-muted font-inter text-xs">/</span>
          <span className="font-inter text-[10px] tracking-widest uppercase text-charcoal">
            {product.name}
          </span>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* ── Gallery ── */}
          <div>
            <div className="relative aspect-[4/5] overflow-hidden bg-beige mb-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImg}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.gallery[activeImg] ?? product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-4 left-4 flex gap-2">
                {product.isBestseller && (
                  <span className="bg-charcoal text-cream font-inter text-[9px] tracking-widest uppercase px-3 py-1">
                    Bestseller
                  </span>
                )}
                {product.isNew && (
                  <span className="bg-rose-gold text-cream font-inter text-[9px] tracking-widest uppercase px-3 py-1">
                    New
                  </span>
                )}
              </div>
            </div>

            {product.gallery.length > 1 && (
              <div className="flex gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`relative w-20 h-20 overflow-hidden transition-all duration-200 ${
                      activeImg === i
                        ? 'ring-2 ring-rose-gold ring-offset-1'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Details ── */}
          <div>
            <p className="section-label mb-3">{product.fragranceFamily} · {product.gender}</p>
            <h1 className="font-playfair text-4xl lg:text-5xl font-normal text-charcoal leading-tight">
              {product.name}
            </h1>
            <p className="font-cormorant text-xl italic text-muted mt-1">{product.subtitle}</p>

            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    weight={i < Math.round(product.rating) ? 'fill' : 'light'}
                    className={i < Math.round(product.rating) ? 'text-rose-gold' : 'text-beige'}
                  />
                ))}
              </div>
              <span className="font-inter text-xs text-muted">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-playfair text-3xl font-semibold text-charcoal">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="font-inter text-base text-muted line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <div className="w-full h-px bg-border-light my-6" />

            <p className="font-inter text-sm text-muted leading-relaxed">{product.description}</p>

            {/* Volume */}
            <div className="mt-7">
              <p className="font-inter text-[10px] tracking-widest uppercase text-charcoal mb-3">Size</p>
              <div className="flex gap-2">
                {product.volume.map((v) => (
                  <button
                    key={v}
                    onClick={() => setSelectedVolume(v)}
                    className={`px-5 py-2.5 font-inter text-xs transition-all duration-200 ${
                      volume === v
                        ? 'bg-charcoal text-cream'
                        : 'border border-border-light text-muted hover:border-charcoal hover:text-charcoal'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + CTA */}
            <div className="mt-7 flex items-center gap-4">
              <div className="flex items-center border border-border-light">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-11 h-11 flex items-center justify-center text-muted hover:text-charcoal transition-colors"
                >
                  <Minus size={14} weight="light" />
                </button>
                <span className="w-10 text-center font-inter text-sm font-medium text-charcoal">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-11 h-11 flex items-center justify-center text-muted hover:text-charcoal transition-colors"
                >
                  <Plus size={14} weight="light" />
                </button>
              </div>

              <button onClick={handleAddToCart} className="btn-primary flex-1 justify-center">
                <ShoppingBag size={15} weight="light" />
                Add to Cart
              </button>

              <button
                onClick={() => {
                  toggleWishlist(product.id)
                  toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist')
                }}
                className={`w-11 h-11 flex items-center justify-center border transition-all duration-200 ${
                  inWishlist
                    ? 'border-rose-gold text-rose-gold'
                    : 'border-border-light text-muted hover:border-rose-gold hover:text-rose-gold'
                }`}
              >
                <Heart size={16} weight={inWishlist ? 'fill' : 'light'} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex items-center gap-6">
              {[
                { Icon: Certificate, label: 'Authentic' },
                { Icon: Leaf, label: 'Cruelty-Free' },
                { Icon: Timer, label: `${product.longevity} longevity` },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <Icon size={13} weight="light" className="text-taupe" />
                  <span className="font-inter text-[10px] text-muted">{label}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="mt-10 border-t border-border-light pt-8">
              <div className="flex gap-8 border-b border-border-light mb-6">
                {(['notes', 'ingredients', 'details'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setOpenTab(tab)}
                    className={`pb-3 font-inter text-[10px] tracking-widest uppercase transition-all duration-200 relative ${
                      openTab === tab ? 'text-charcoal' : 'text-muted hover:text-charcoal'
                    }`}
                  >
                    {tab === 'notes' ? 'Fragrance Notes' : tab === 'ingredients' ? 'Story' : 'Details'}
                    {openTab === tab && (
                      <motion.div layoutId="tab-indicator" className="absolute -bottom-px left-0 right-0 h-px bg-charcoal" />
                    )}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {openTab === 'notes' && (
                  <motion.div
                    key="notes"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    {[
                      { label: 'Top Notes', notes: product.topNotes },
                      { label: 'Heart Notes', notes: product.middleNotes },
                      { label: 'Base Notes', notes: product.baseNotes },
                    ].map(({ label, notes }) => (
                      <div key={label}>
                        <p className="font-inter text-[9px] tracking-widest uppercase text-rose-gold mb-2">{label}</p>
                        <div className="flex flex-wrap gap-2">
                          {notes.map(({ name }) => (
                            <span key={name} className="font-inter text-xs text-charcoal bg-beige px-3 py-1.5">
                              {name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
                {openTab === 'ingredients' && (
                  <motion.div
                    key="ingredients"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-inter text-sm text-muted leading-relaxed">{product.story}</p>
                  </motion.div>
                )}
                {openTab === 'details' && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2"
                  >
                    {[
                      ['Fragrance Family', product.fragranceFamily],
                      ['Gender', product.gender],
                      ['Longevity', product.longevity],
                      ['Available Sizes', product.volume.join(', ')],
                    ].map(([key, val]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-border-light">
                        <span className="font-inter text-xs text-muted">{key}</span>
                        <span className="font-inter text-xs font-medium text-charcoal">{val}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <p className="section-label mb-3">You May Also Like</p>
            <h2 className="font-playfair text-3xl lg:text-4xl font-normal text-charcoal">Complete Your Collection</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>

      </div>
    </div>
  )
}
