'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash, ArrowRight, ShoppingBag } from '@phosphor-icons/react'
import { useCartStore } from '@/lib/store'
import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/data'

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, itemCount } = useCartStore()
  const count = itemCount()
  const sub = subtotal()
  const shipping = sub > 150 ? 0 : 15
  const total = sub + shipping

  const recommended = products.slice(0, 3)

  if (count === 0) {
    return (
      <div className="min-h-[100dvh] bg-cream pt-28 pb-20 flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <ShoppingBag size={48} weight="thin" className="text-taupe mx-auto mb-6" />
          <h1 className="font-playfair text-3xl font-normal text-charcoal mb-3">
            Your cart is empty
          </h1>
          <p className="font-inter text-sm text-muted mb-8 max-w-sm mx-auto">
            Discover our collection of luxury fragrances and find your signature scent.
          </p>
          <Link href="/collection" className="btn-primary inline-flex group">
            Explore Collection
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] bg-cream pt-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="mb-12">
          <p className="section-label mb-3">Review</p>
          <h1 className="font-playfair text-4xl lg:text-5xl font-normal text-charcoal">
            Your Cart ({count})
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">

          {/* ── Items ── */}
          <div>
            <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto] gap-4 pb-3 border-b border-border-light mb-2">
              {['Product', 'Size', 'Qty', 'Total'].map((h) => (
                <p key={h} className="font-inter text-[9px] tracking-widest uppercase text-muted last:text-right">
                  {h}
                </p>
              ))}
            </div>

            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={`${item.id}-${item.volume}`}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-border-light overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-4 py-6 items-center">

                    {/* Product */}
                    <div className="flex gap-5 items-center">
                      <div className="relative w-20 h-24 shrink-0 bg-beige overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div>
                        <p className="font-playfair text-base font-semibold text-charcoal">{item.name}</p>
                        <p className="font-inter text-xs text-muted mt-0.5">Eau de Parfum</p>
                        <p className="font-inter text-xs text-rose-gold mt-1">${item.price}</p>
                        <button
                          onClick={() => removeItem(item.id, item.volume)}
                          className="flex items-center gap-1 font-inter text-[10px] tracking-widest uppercase text-muted hover:text-rose-gold transition-colors mt-2"
                        >
                          <Trash size={11} weight="light" /> Remove
                        </button>
                      </div>
                    </div>

                    {/* Size */}
                    <div className="text-center">
                      <span className="font-inter text-xs text-charcoal bg-beige px-3 py-1.5">
                        {item.volume}
                      </span>
                    </div>

                    {/* Qty */}
                    <div className="flex items-center border border-border-light">
                      <button
                        onClick={() => updateQty(item.id, item.volume, item.quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center text-muted hover:text-charcoal transition-colors"
                      >
                        <Minus size={12} weight="light" />
                      </button>
                      <span className="w-8 text-center font-inter text-sm text-charcoal">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.volume, item.quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center text-muted hover:text-charcoal transition-colors"
                      >
                        <Plus size={12} weight="light" />
                      </button>
                    </div>

                    {/* Total */}
                    <div className="text-right">
                      <span className="font-playfair text-base font-semibold text-charcoal">
                        ${(item.price * item.quantity).toFixed(0)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Continue shopping */}
            <div className="mt-8">
              <Link
                href="/collection"
                className="font-inter text-xs tracking-widest uppercase text-muted hover:text-charcoal transition-colors underline underline-offset-4"
              >
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* ── Summary ── */}
          <div>
            <div className="bg-beige p-7 sticky top-28">
              <h2 className="font-playfair text-xl font-semibold text-charcoal mb-6">
                Order Summary
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-inter text-sm text-muted">Subtotal</span>
                  <span className="font-inter text-sm font-medium text-charcoal">${sub.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-inter text-sm text-muted">Shipping</span>
                  <span className="font-inter text-sm font-medium text-charcoal">
                    {shipping === 0 ? 'Free' : `$${shipping}`}
                  </span>
                </div>
                {sub < 150 && (
                  <p className="font-inter text-[11px] text-rose-gold">
                    Add ${(150 - sub).toFixed(0)} more for free shipping
                  </p>
                )}
                <div className="border-t border-border-light pt-3 flex justify-between">
                  <span className="font-inter text-sm font-semibold text-charcoal">Total</span>
                  <span className="font-playfair text-xl font-semibold text-charcoal">
                    ${total.toFixed(0)}
                  </span>
                </div>
              </div>

              {/* Promo */}
              <div className="mt-5 flex">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 bg-white border border-border-light px-4 py-3 font-inter text-xs text-charcoal placeholder:text-muted outline-none focus:border-rose-gold transition-colors"
                />
                <button className="bg-charcoal text-cream px-4 py-3 font-inter text-[10px] tracking-widest uppercase hover:bg-charcoal-light transition-colors">
                  Apply
                </button>
              </div>

              <Link href="/checkout" className="btn-gold w-full justify-center mt-5 block text-center">
                Proceed to Checkout
              </Link>

              <div className="mt-4 flex items-center justify-center gap-1">
                <span className="font-inter text-[10px] text-muted">Secure checkout · SSL encrypted</span>
              </div>
            </div>
          </div>

        </div>

        {/* Recommended */}
        <div className="mt-24">
          <div className="text-center mb-10">
            <p className="section-label mb-3">Complete Your Ritual</p>
            <h2 className="font-playfair text-3xl font-normal text-charcoal">
              You Might Also Like
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6">
            {recommended.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
